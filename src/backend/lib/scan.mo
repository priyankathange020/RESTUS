import Text "mo:core/Text";
import Time "mo:core/Time";
import Types "../types/scan";
import CommonTypes "../types/common";

module {
  // ── helpers ────────────────────────────────────────────────────────────────

  func containsAny(lower : Text, keywords : [Text]) : [Text] {
    var found : [Text] = [];
    for (kw in keywords.vals()) {
      if (lower.contains(#text kw)) {
        found := found.concat([kw]);
      };
    };
    found;
  };

  func capAt100(n : Nat) : Nat {
    if (n > 100) 100 else n;
  };

  func verdictFromScore(score : Nat) : Text {
    if (score <= 30) "Safe"
    else if (score <= 70) "Suspicious"
    else "Phishing";
  };

  // ── URL analysis ───────────────────────────────────────────────────────────

  func analyzeUrl(content : Text) : { riskScore : Nat; explanation : Text; indicators : [Text] } {
    let lower = content.toLower();
    var score : Nat = 0;
    var indicators : [Text] = [];

    // Suspicious keywords: +10 each
    let urlKeywords = [
      "login", "verify", "account", "secure", "update", "confirm",
      "banking", "paypal", "amazon", "free", "win", "prize", "urgent",
    ];
    let foundKeywords = containsAny(lower, urlKeywords);
    for (kw in foundKeywords.vals()) {
      score += 10;
      indicators := indicators.concat(["Suspicious keyword detected: \"" # kw # "\""]);
    };

    // IP-based URL: +25
    // Simple heuristic: digit sequences separated by dots (e.g. 192.168)
    var hasIpPattern = false;
    let parts = lower.split(#text ".");
    var consecutiveDigitParts : Nat = 0;
    for (part in parts) {
      // Check if part is all digits (basic IP segment check)
      var allDigits = true;
      var partEmpty = true;
      for (c in part.toIter()) {
        partEmpty := false;
        if (c < '0' or c > '9') { allDigits := false };
      };
      if (allDigits and not partEmpty) {
        consecutiveDigitParts += 1;
      } else {
        consecutiveDigitParts := 0;
      };
      if (consecutiveDigitParts >= 3) { hasIpPattern := true };
    };
    if (hasIpPattern) {
      score += 25;
      indicators := indicators.concat(["IP-based URL detected (possible phishing host)"]);
    };

    // Excessive subdomains (>3 dots): +15
    var dotCount : Nat = 0;
    for (c in lower.toIter()) {
      if (c == '.') { dotCount += 1 };
    };
    if (dotCount > 3) {
      score += 15;
      indicators := indicators.concat(["Excessive subdomains detected (" # dotCount.toText() # " dots)"]);
    };

    // Non-standard TLDs: +20
    let badTlds = [".xyz", ".tk", ".ml", ".ga", ".cf", ".gq"];
    for (tld in badTlds.vals()) {
      if (lower.endsWith(#text tld) or lower.contains(#text (tld # "/"))) {
        score += 20;
        indicators := indicators.concat(["Non-standard TLD detected: " # tld]);
      };
    };

    // Very long URL (>100 chars): +10
    if (content.size() > 100) {
      score += 10;
      indicators := indicators.concat(["Unusually long URL (" # content.size().toText() # " characters)"]);
    };

    // Contains @ symbol: +25
    if (lower.contains(#text "@")) {
      score += 25;
      indicators := indicators.concat(["URL contains '@' symbol (possible redirect trick)"]);
    };

    let capped = capAt100(score);
    let explanation = if (capped == 0) {
      "No suspicious patterns were detected in this URL."
    } else {
      "Analysis detected " # indicators.size().toText() # " suspicious pattern(s) in the URL. " #
      "Risk score: " # capped.toText() # "/100. " #
      (if (capped > 70) "This URL shows strong signs of phishing."
       else if (capped > 30) "This URL shows some suspicious characteristics."
       else "Minor concerns detected — proceed with caution.")
    };

    { riskScore = capped; explanation; indicators };
  };

  // ── Email/SMS analysis ─────────────────────────────────────────────────────

  func analyzeTextContent(content : Text) : { riskScore : Nat; explanation : Text; indicators : [Text] } {
    let lower = content.toLower();
    var score : Nat = 0;
    var indicators : [Text] = [];

    // Urgency phrases: +10 each
    let urgencyPhrases = [
      "urgent", "immediately", "expire", "suspended", "verify now",
      "act now", "click here", "limited time", "won", "congratulations",
      "free gift",
    ];
    for (phrase in urgencyPhrases.vals()) {
      if (lower.contains(#text phrase)) {
        score += 10;
        indicators := indicators.concat(["Urgency phrase detected: \"" # phrase # "\""]);
      };
    };

    // Threat phrases: +20 each
    let threatPhrases = [
      "account suspended", "legal action", "unauthorized access", "hacked",
    ];
    for (phrase in threatPhrases.vals()) {
      if (lower.contains(#text phrase)) {
        score += 20;
        indicators := indicators.concat(["Threat language detected: \"" # phrase # "\""]);
      };
    };

    // Suspicious links: +15
    if (lower.contains(#text "http://")) {
      score += 15;
      indicators := indicators.concat(["Suspicious unencrypted link (http://) found in content"]);
    };

    // Sender spoofing patterns: +5
    let spoofPatterns = ["no-reply", "admin", "support", "security"];
    for (pattern in spoofPatterns.vals()) {
      if (lower.contains(#text pattern)) {
        score += 5;
        indicators := indicators.concat(["Potential sender spoofing pattern: \"" # pattern # "\""]);
      };
    };

    let capped = capAt100(score);
    let explanation = if (capped == 0) {
      "No suspicious patterns were detected in this message."
    } else {
      "Analysis detected " # indicators.size().toText() # " suspicious pattern(s) in the message. " #
      "Risk score: " # capped.toText() # "/100. " #
      (if (capped > 70) "This message shows strong signs of phishing."
       else if (capped > 30) "This message shows some suspicious characteristics."
       else "Minor concerns detected — proceed with caution.")
    };

    { riskScore = capped; explanation; indicators };
  };

  // ── Public API ─────────────────────────────────────────────────────────────

  /// Analyze input and return scoring fields (without owner/id/timestamp)
  public func analyze(scanType : Text, content : Text) : { riskScore : Nat; verdict : Text; explanation : Text; indicators : [Text] } {
    let lower = scanType.toLower();
    let result = if (lower == "url") {
      analyzeUrl(content);
    } else {
      analyzeTextContent(content);
    };
    {
      riskScore = result.riskScore;
      verdict = verdictFromScore(result.riskScore);
      explanation = result.explanation;
      indicators = result.indicators;
    };
  };

  /// Format a ScanResult as plain text for TXT export
  public func formatTxt(result : Types.ScanResult) : Text {
    let ts = result.timestamp;
    let dateStr = "Timestamp: " # ts.toText() # " ns";

    var indicatorLines = "";
    for (ind in result.indicators.vals()) {
      indicatorLines := indicatorLines # "- " # ind # "\n";
    };
    if (indicatorLines == "") {
      indicatorLines := "- None detected\n";
    };

    "RESTUS SCAN REPORT\n" #
    "==================\n" #
    "Report ID: " # result.id # "\n" #
    "Date: " # dateStr # "\n" #
    "Scan Type: " # result.scanType # "\n" #
    "\n" #
    "VERDICT: " # result.verdict # "\n" #
    "Risk Score: " # result.riskScore.toText() # "/100\n" #
    "\n" #
    "CONTENT ANALYZED:\n" #
    result.content # "\n" #
    "\n" #
    "EXPLANATION:\n" #
    result.explanation # "\n" #
    "\n" #
    "INDICATORS DETECTED:\n" #
    indicatorLines #
    "\n" #
    "Generated by Restus - Smart AI Shield Against Phishing\n";
  };

  /// Generate a unique scan ID from owner principal and timestamp
  public func generateId(owner : CommonTypes.UserId, timestamp : CommonTypes.Timestamp) : CommonTypes.ScanId {
    owner.toText() # "-" # timestamp.toText();
  };
};
