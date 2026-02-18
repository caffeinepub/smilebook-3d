import Text "mo:core/Text";
import List "mo:core/List";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Int "mo:core/Int";
import Principal "mo:core/Principal";

import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  public type Service = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    durationMinutes : Nat;
    icon : Text;
  };

  public type AppointmentStatus = {
    #pending;
    #approved;
    #cancelled;
    #completed;
  };

  public type Appointment = {
    id : Nat;
    name : Text;
    phone : Text;
    email : Text;
    serviceId : Nat;
    scheduledTime : Time.Time;
    status : AppointmentStatus;
    message : Text;
    createdAt : Time.Time;
  };

  var nextServiceId = 0;
  var nextAppointmentId = 0;

  let services = Map.empty<Nat, Service>();
  let appointments = Map.empty<Nat, Appointment>();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public shared ({ caller }) func addService(
    name : Text,
    description : Text,
    price : Nat,
    durationMinutes : Nat,
    icon : Text,
  ) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only Admins can Add Services");
    };

    let service : Service = {
      id = nextServiceId;
      name;
      description;
      price;
      durationMinutes;
      icon;
    };

    services.add(nextServiceId, service);
    nextServiceId += 1;
    service.id;
  };

  public shared ({ caller }) func updateService(id : Nat, name : Text, description : Text, price : Nat, durationMinutes : Nat, icon : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only Admins can Update Services");
    };

    switch (services.get(id)) {
      case (null) { Runtime.trap("Service not found") };
      case (?_existing) {
        let service : Service = {
          id;
          name;
          description;
          price;
          durationMinutes;
          icon;
        };
        services.add(id, service);
      };
    };
  };

  public shared ({ caller }) func deleteService(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only Admins can Delete Services");
    };

    services.remove(id);
  };

  public query ({ caller }) func getAllServices() : async [Service] {
    services.values().toArray();
  };

  public query ({ caller }) func getService(id : Nat) : async ?Service {
    services.get(id);
  };

  public shared ({ caller }) func bookAppointment(
    name : Text,
    phone : Text,
    email : Text,
    serviceId : Nat,
    scheduledTime : Time.Time,
    message : Text,
  ) : async Nat {
    switch (services.get(serviceId)) {
      case (null) { Runtime.trap("Service not found") };
      case (?_service) {
        if (isDoubleBooked(serviceId, scheduledTime)) {
          Runtime.trap("Time slot already booked");
        };

        let appointment : Appointment = {
          id = nextAppointmentId;
          name;
          phone;
          email;
          serviceId;
          scheduledTime;
          status = #pending;
          message;
          createdAt = Time.now();
        };

        appointments.add(nextAppointmentId, appointment);
        nextAppointmentId += 1;
        appointment.id;
      };
    };
  };

  public shared ({ caller }) func updateAppointmentStatus(id : Nat, status : AppointmentStatus) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only Admins can Update Appointment Status");
    };

    switch (appointments.get(id)) {
      case (null) { Runtime.trap("Appointment not found") };
      case (?appointment) {
        let updatedAppointment : Appointment = {
          id = appointment.id;
          name = appointment.name;
          phone = appointment.phone;
          email = appointment.email;
          serviceId = appointment.serviceId;
          scheduledTime = appointment.scheduledTime;
          message = appointment.message;
          createdAt = appointment.createdAt;
          status;
        };
        appointments.add(id, updatedAppointment);
      };
    };
  };

  public query ({ caller }) func getAllAppointments() : async [Appointment] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only Admins can view all appointments");
    };
    appointments.values().toArray();
  };

  public query ({ caller }) func getAppointment(id : Nat) : async ?Appointment {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only Admins can view appointment details");
    };
    appointments.get(id);
  };

  public query ({ caller }) func getAppointmentsByStatus(status : AppointmentStatus) : async [Appointment] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only Admins can view appointments by status");
    };
    let filtered = appointments.values().toArray().filter(
      func(a) {
        a.status == status;
      }
    );
    filtered;
  };

  public query ({ caller }) func getAppointmentsByDate(date : Time.Time) : async [Appointment] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only Admins can view appointments by date");
    };
    let filtered = appointments.values().toArray().filter(
      func(a) {
        a.scheduledTime >= date and a.scheduledTime < date + 86400_000_000_000;
      }
    );
    filtered;
  };

  func abs(n : Int) : Int {
    if (n < 0) { -n } else { n };
  };

  func isDoubleBooked(serviceId : Nat, scheduledTime : Time.Time) : Bool {
    let service = switch (services.get(serviceId)) {
      case (null) { return false };
      case (?service) { service };
    };

    let conflicting = appointments.values().toArray().find(
      func(a) {
        a.serviceId == serviceId and abs(a.scheduledTime - scheduledTime) < (service.durationMinutes * 60 * 1_000_000_000)
      }
    );
    switch (conflicting) {
      case (null) { false };
      case (?_) { true };
    };
  };

  public type Testimonial = {
    id : Nat;
    name : Text;
    message : Text;
    rating : Nat;
  };

  var nextTestimonialId = 0;

  let testimonials = Map.empty<Nat, Testimonial>();

  public shared ({ caller }) func addTestimonial(name : Text, message : Text, rating : Nat) : async Nat {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only Admins can add testimonials");
    };

    let testimonial : Testimonial = {
      id = nextTestimonialId;
      name;
      message;
      rating;
    };

    testimonials.add(nextTestimonialId, testimonial);
    nextTestimonialId += 1;
    testimonial.id;
  };

  public query ({ caller }) func getAllTestimonials() : async [Testimonial] {
    testimonials.values().toArray();
  };

  public type ContactInquiry = {
    id : Nat;
    name : Text;
    phone : Text;
    email : Text;
    message : Text;
    createdAt : Time.Time;
  };

  var nextInquiryId = 0;

  let contactInquiries = Map.empty<Nat, ContactInquiry>();

  public shared ({ caller }) func submitContactInquiry(
    name : Text,
    phone : Text,
    email : Text,
    message : Text,
  ) : async Nat {
    let inquiry : ContactInquiry = {
      id = nextInquiryId;
      name;
      phone;
      email;
      message;
      createdAt = Time.now();
    };

    contactInquiries.add(nextInquiryId, inquiry);
    nextInquiryId += 1;
    inquiry.id;
  };

  public query ({ caller }) func getAllContactInquiries() : async [ContactInquiry] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only Admins can view contact inquiries");
    };
    contactInquiries.values().toArray();
  };

  module AppointmentHelper {
    public func compareByScheduledTime(a1 : Appointment, a2 : Appointment) : Order.Order {
      Int.compare(a1.scheduledTime, a2.scheduledTime);
    };
  };
};
