import Map "mo:core/Map";
import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Types "types/scan";
import CommonTypes "types/common";
import ScanMixin "mixins/scan-api";
import ContactMixin "mixins/contact-api";
import ChatbotMixin "mixins/chatbot-api";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let scans = Map.empty<CommonTypes.ScanId, Types.ScanResult>();
  let userScans = Map.empty<CommonTypes.UserId, List.List<CommonTypes.ScanId>>();
  let contacts = List.empty<Types.ContactSubmission>();

  include ScanMixin(accessControlState, scans, userScans);
  include ContactMixin(accessControlState, contacts);
  include ChatbotMixin(accessControlState);
};
