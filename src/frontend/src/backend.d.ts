import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Announcement {
    date: Time;
    message: string;
}
export interface JobAlert {
    id: bigint;
    postDate: Time;
    status: Status;
    title: string;
    applyLink?: string;
    description: string;
    category: Category;
    organization: string;
    lastDate?: Time;
}
export type Time = bigint;
export enum Category {
    CSC = "CSC",
    Admission = "Admission",
    CenterJobs = "CenterJobs",
    Results = "Results",
    GovtScheme = "GovtScheme",
    SarkariJobs = "SarkariJobs",
    Scholarships = "Scholarships",
    AnswerKeys = "AnswerKeys",
    AdmitCards = "AdmitCards",
    HaryanaJobs = "HaryanaJobs",
    OfflineForm = "OfflineForm"
}
export enum Status {
    New = "New",
    Closed = "Closed",
    Active = "Active"
}
export interface backendInterface {
    addAnnouncement(message: string): Promise<bigint>;
    addJobAlert(title: string, category: Category, lastDate: Time | null, applyLink: string | null, description: string, organization: string): Promise<bigint>;
    getAnnouncements(): Promise<Array<Announcement>>;
    getJobAlerts(): Promise<Array<JobAlert>>;
    getJobAlertsByCategory(category: Category): Promise<Array<JobAlert>>;
}
