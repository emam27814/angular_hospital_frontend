import { Department } from './department.model';

export interface Doctor {
    id?: number;
    fullName: string;
    specialization: string;
    licenseNumber: string;
    phone?: string;
    email: string;
    userName?: string;
    experienceYears?: number;
    consultationFee?: number;
    availabilityStatus?: string; // AVAILABLE, ON_LEAVE, BUSY
    qualification?: string;
    registrationNumber?: string;
    shiftTiming?: string;
    consultationType?: string;
    bio?: string;
    photo?: string;
    department?: Department;
    createdAt?: Date;
    updatedAt?: Date;
}
