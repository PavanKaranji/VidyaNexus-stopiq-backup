export declare class TimetableSlotDto {
    dayOfWeek: number;
    periodNumber: number;
    subject: string;
    teacherId: string;
}
export declare class UpsertTimetableDto {
    classSectionId: string;
    entries: TimetableSlotDto[];
}
