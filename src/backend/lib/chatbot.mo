import Text "mo:core/Text";

module {
  /// Return a rule-based chatbot response for the given message
  public func getResponse(message : Text) : Text {
    let lower = message.toLower();

    if (lower.contains(#text "what is phishing") or lower.contains(#text "what's phishing")) {
      "Phishing is a type of cyber attack where criminals impersonate trusted entities to steal sensitive information like passwords or credit cards."
    } else if (lower.contains(#text "how does scanning work") or lower.contains(#text "how does the scan work")) {
      "Restus analyzes your URL, email, or SMS using advanced pattern recognition to detect suspicious keywords, domain anomalies, and threat indicators."
    } else if (lower.contains(#text "is this safe") or (lower.contains(#text "safe") and lower.size() < 20)) {
      "To check if something is safe, paste the URL, email content, or SMS text in the scanner on the dashboard and click 'Scan Now'."
    } else if (lower.contains(#text "how to use") or lower.contains(#text "how do i")) {
      "Simply log in, go to the Dashboard, select URL/Email/SMS tab, paste your content, and click Scan Now. You'll get an instant risk report."
    } else if (lower.contains(#text "export") or lower.contains(#text "report")) {
      "After scanning, visit the Report page to view your detailed risk analysis. You can download the full report as a TXT file."
    } else {
      "I'm the Restus assistant! I can help you understand phishing, explain how scanning works, or guide you through using the platform. What would you like to know?"
    };
  };
};
