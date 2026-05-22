import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Time "mo:core/Time";

actor {
  type Category = {
    #CSC;
    #SarkariJobs;
    #GovtScheme;
    #AdmitCards;
    #Results;
    #OfflineForm;
    #Admission;
    #HaryanaJobs;
    #CenterJobs;
    #AnswerKeys;
    #Scholarships;
  };

  type Status = {
    #New;
    #Active;
    #Closed;
  };

  type JobAlert = {
    id : Nat;
    title : Text;
    category : Category;
    postDate : Time.Time;
    lastDate : ?Time.Time;
    applyLink : ?Text;
    status : Status;
    description : Text;
    organization : Text;
  };

  type Announcement = {
    message : Text;
    date : Time.Time;
  };

  let jobAlerts = Map.empty<Nat, JobAlert>();
  let announcements = Map.empty<Nat, Announcement>();

  var nextJobId = 1;
  var nextAnnouncementId = 1;

  public shared ({ caller }) func addJobAlert(
    title : Text,
    category : Category,
    lastDate : ?Time.Time,
    applyLink : ?Text,
    description : Text,
    organization : Text,
  ) : async Nat {
    let jobAlert : JobAlert = {
      id = nextJobId;
      title;
      category;
      postDate = Time.now();
      lastDate;
      applyLink;
      status = #New;
      description;
      organization;
    };

    jobAlerts.add(nextJobId, jobAlert);
    nextJobId += 1;
    jobAlert.id;
  };

  public query ({ caller }) func getJobAlerts() : async [JobAlert] {
    jobAlerts.values().toArray();
  };

  public query ({ caller }) func getJobAlertsByCategory(category : Category) : async [JobAlert] {
    jobAlerts.values().toArray().filter(
      func(alert) {
        alert.category == category;
      }
    );
  };

  public shared ({ caller }) func addAnnouncement(message : Text) : async Nat {
    let announcement : Announcement = {
      message;
      date = Time.now();
    };

    announcements.add(nextAnnouncementId, announcement);
    nextAnnouncementId += 1;
    nextAnnouncementId - 1;
  };

  public query ({ caller }) func getAnnouncements() : async [Announcement] {
    announcements.values().toArray();
  };
};
