import AccessControl "mo:caffeineai-authorization/access-control";
import ChatbotLib "../lib/chatbot";

mixin (
  accessControlState : AccessControl.AccessControlState,
) {
  /// Get a rule-based chatbot response
  public query func getChatbotResponse(message : Text) : async Text {
    ChatbotLib.getResponse(message);
  };
};
