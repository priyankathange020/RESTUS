import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/scan";
import CommonTypes "../types/common";
import ScanLib "../lib/scan";

mixin (
  accessControlState : AccessControl.AccessControlState,
  scans : Map.Map<CommonTypes.ScanId, Types.ScanResult>,
  userScans : Map.Map<CommonTypes.UserId, List.List<CommonTypes.ScanId>>,
) {
  /// Submit a scan and return the result
  public shared ({ caller }) func submitScan(scanType : Text, content : Text) : async Types.ScanResult {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to scan");
    };

    let timestamp = Time.now();
    let id = ScanLib.generateId(caller, timestamp);
    let analysis = ScanLib.analyze(scanType, content);

    let result : Types.ScanResult = {
      id;
      owner = caller;
      scanType;
      content;
      riskScore = analysis.riskScore;
      verdict = analysis.verdict;
      explanation = analysis.explanation;
      indicators = analysis.indicators;
      timestamp;
    };

    scans.add(id, result);

    // Append to user's scan ID list
    switch (userScans.get(caller)) {
      case (?idList) {
        idList.add(id);
      };
      case null {
        let newList = List.empty<CommonTypes.ScanId>();
        newList.add(id);
        userScans.add(caller, newList);
      };
    };

    result;
  };

  /// Retrieve a single report by ID (caller must own it or be admin)
  public query ({ caller }) func getReport(id : CommonTypes.ScanId) : async ?Types.ScanResult {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view reports");
    };
    switch (scans.get(id)) {
      case (?result) {
        if (Principal.equal(result.owner, caller) or AccessControl.isAdmin(accessControlState, caller)) {
          ?result;
        } else {
          Runtime.trap("Unauthorized: You can only view your own reports");
        };
      };
      case null { null };
    };
  };

  /// Get scan history for the calling user
  public query ({ caller }) func getScanHistory() : async [Types.ScanResult] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view scan history");
    };
    switch (userScans.get(caller)) {
      case (?idList) {
        let results = List.empty<Types.ScanResult>();
        idList.forEach(func(id) {
          switch (scans.get(id)) {
            case (?r) { results.add(r) };
            case null {};
          };
        });
        results.toArray();
      };
      case null { [] };
    };
  };

  /// Export a report as formatted plain text
  public query ({ caller }) func exportTxt(id : CommonTypes.ScanId) : async ?Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to export reports");
    };
    switch (scans.get(id)) {
      case (?result) {
        if (Principal.equal(result.owner, caller) or AccessControl.isAdmin(accessControlState, caller)) {
          ?ScanLib.formatTxt(result);
        } else {
          Runtime.trap("Unauthorized: You can only export your own reports");
        };
      };
      case null { null };
    };
  };
};
