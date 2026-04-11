import List "mo:core/List";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/scan";

mixin (
  accessControlState : AccessControl.AccessControlState,
  contacts : List.List<Types.ContactSubmission>,
) {
  /// Submit a contact form entry
  public shared ({ caller }) func submitContact(name : Text, email : Text, message : Text) : async Bool {
    let submission : Types.ContactSubmission = {
      name;
      email;
      message;
      timestamp = Time.now();
    };
    contacts.add(submission);
    true;
  };
};
