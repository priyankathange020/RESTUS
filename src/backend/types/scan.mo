import CommonTypes "common";

module {
  public type ScanType = { #url; #email; #sms };
  public type Verdict = { #safe; #suspicious; #phishing };

  public type ScanResult = {
    id : CommonTypes.ScanId;
    owner : CommonTypes.UserId;
    scanType : Text;
    content : Text;
    riskScore : Nat;
    verdict : Text;
    explanation : Text;
    indicators : [Text];
    timestamp : CommonTypes.Timestamp;
  };

  public type ContactSubmission = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : CommonTypes.Timestamp;
  };
};
