import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface Service {
    id: bigint;
    icon: string;
    name: string;
    description: string;
    durationMinutes: bigint;
    price: bigint;
}
export interface Appointment {
    id: bigint;
    status: AppointmentStatus;
    scheduledTime: Time;
    name: string;
    createdAt: Time;
    email: string;
    message: string;
    serviceId: bigint;
    phone: string;
}
export interface ContactInquiry {
    id: bigint;
    name: string;
    createdAt: Time;
    email: string;
    message: string;
    phone: string;
}
export interface Testimonial {
    id: bigint;
    name: string;
    message: string;
    rating: bigint;
}
export enum AppointmentStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed",
    approved = "approved"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addService(name: string, description: string, price: bigint, durationMinutes: bigint, icon: string): Promise<bigint>;
    addTestimonial(name: string, message: string, rating: bigint): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    bookAppointment(name: string, phone: string, email: string, serviceId: bigint, scheduledTime: Time, message: string): Promise<bigint>;
    deleteService(id: bigint): Promise<void>;
    getAllAppointments(): Promise<Array<Appointment>>;
    getAllContactInquiries(): Promise<Array<ContactInquiry>>;
    getAllServices(): Promise<Array<Service>>;
    getAllTestimonials(): Promise<Array<Testimonial>>;
    getAppointment(id: bigint): Promise<Appointment | null>;
    getAppointmentsByDate(date: Time): Promise<Array<Appointment>>;
    getAppointmentsByStatus(status: AppointmentStatus): Promise<Array<Appointment>>;
    getCallerUserRole(): Promise<UserRole>;
    getService(id: bigint): Promise<Service | null>;
    isCallerAdmin(): Promise<boolean>;
    submitContactInquiry(name: string, phone: string, email: string, message: string): Promise<bigint>;
    updateAppointmentStatus(id: bigint, status: AppointmentStatus): Promise<void>;
    updateService(id: bigint, name: string, description: string, price: bigint, durationMinutes: bigint, icon: string): Promise<void>;
}
