import MixinStorage "blob-storage/Mixin";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Order "mo:core/Order";
import List "mo:core/List";
import Storage "blob-storage/Storage";

actor {
  include MixinStorage();

  type LoveLetter = {
    title : Text;
    body : Text;
    signature : Text;
  };

  type PhotoSlot = {
    caption : Text;
    photo : ?Storage.ExternalBlob;
  };

  type PhotoboothStrip = {
    title : Text;
    dateLabel : Text;
    photos : [PhotoSlot];
    timestamp : Time.Time;
  };

  type SiteMetadata = {
    coupleNames : Text;
    anniversaryDate : Text;
    heroSubtitle : Text;
  };

  module PhotoboothStrip {
    public func compareByTimestamp(a : PhotoboothStrip, b : PhotoboothStrip) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  // Persistent Data
  var loveLetter : LoveLetter = {
    title = "Welcome to Our Love Story";
    body = "This is the beginning of a beautiful journey together.";
    signature = "With all my love";
  };

  let photoboothStrips = List.empty<PhotoboothStrip>();

  var siteMetadata : SiteMetadata = {
    coupleNames = "Your Names Here";
    anniversaryDate = "Anniversary Date";
    heroSubtitle = "Our Journey Together";
  };

  // Love Letter Management
  public shared ({ caller }) func updateLoveLetter(newLetter : LoveLetter) : async () {
    loveLetter := newLetter;
  };

  public query ({ caller }) func getLoveLetter() : async LoveLetter {
    loveLetter;
  };

  // Photobooth Strip Management
  public shared ({ caller }) func addPhotoboothStrip(strip : PhotoboothStrip) : async () {
    if (strip.photos.size() > 4) {
      Runtime.trap("A strip can have a maximum of 4 photos");
    };
    photoboothStrips.add(strip);
  };

  public shared ({ caller }) func updatePhotoboothStrip(index : Nat, newStrip : PhotoboothStrip) : async () {
    if (index >= photoboothStrips.size()) {
      Runtime.trap("Invalid Photobooth Strip index");
    };
    if (newStrip.photos.size() > 4) {
      Runtime.trap("A strip can have a maximum of 4 photos");
    };

    let stripsArray = photoboothStrips.toArray();
    let updatedStrips = Array.tabulate(
      stripsArray.size(),
      func(i) {
        if (i == index) { newStrip } else { stripsArray[i] };
      },
    );
    photoboothStrips.clear();
    photoboothStrips.addAll(updatedStrips.values());
  };

  public shared ({ caller }) func deletePhotoboothStrip(index : Nat) : async () {
    if (index >= photoboothStrips.size()) {
      Runtime.trap("Invalid Photobooth Strip index");
    } else {
      let stripsArray = photoboothStrips.toArray();
      let filteredArray = Array.tabulate(
        stripsArray.size() - 1,
        func(i) {
          if (i < index) { stripsArray[i] } else { stripsArray[i + 1] };
        },
      );
      photoboothStrips.clear();
      photoboothStrips.addAll(filteredArray.values());
    };
  };

  public query ({ caller }) func getAllPhotoboothStrips() : async [PhotoboothStrip] {
    photoboothStrips.toArray().sort(PhotoboothStrip.compareByTimestamp);
  };

  public query ({ caller }) func getPhotoboothStrip(index : Nat) : async PhotoboothStrip {
    if (index >= photoboothStrips.size()) {
      Runtime.trap("Invalid Photobooth Strip index");
    };
    let stripsArray = photoboothStrips.toArray();
    stripsArray[index];
  };

  // Site Metadata Management
  public shared ({ caller }) func updateSiteMetadata(newMetadata : SiteMetadata) : async () {
    siteMetadata := newMetadata;
  };

  public query ({ caller }) func getSiteMetadata() : async SiteMetadata {
    siteMetadata;
  };

  // PhotoSlot Management
  public shared ({ caller }) func updatePhotoSlot(stripIndex : Nat, photoIndex : Nat, newSlot : PhotoSlot) : async () {
    if (stripIndex >= photoboothStrips.size()) {
      Runtime.trap("Invalid Photobooth Strip index");
    };

    let stripsArray = photoboothStrips.toArray();
    let selectedStrip = stripsArray[stripIndex];

    if (photoIndex >= selectedStrip.photos.size()) {
      Runtime.trap("Invalid PhotoSlot index");
    };

    let updatedPhotos = Array.tabulate(
      selectedStrip.photos.size(),
      func(i) {
        if (i == photoIndex) { newSlot } else { selectedStrip.photos[i] };
      },
    );

    let updatedStrip : PhotoboothStrip = {
      title = selectedStrip.title;
      dateLabel = selectedStrip.dateLabel;
      photos = updatedPhotos;
      timestamp = selectedStrip.timestamp;
    };

    let updatedStrips = Array.tabulate(
      stripsArray.size(),
      func(i) {
        if (i == stripIndex) { updatedStrip } else { stripsArray[i] };
      },
    );
    photoboothStrips.clear();
    photoboothStrips.addAll(updatedStrips.values());
  };
};
