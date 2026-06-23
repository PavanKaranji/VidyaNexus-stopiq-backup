import { ClassPostService } from './class-post.service';
import { CreateClassPostDto } from './dto';
import type { CurrentUserPayload } from '../common/decorators';
export declare class ClassPostController {
    private readonly classPostService;
    constructor(classPostService: ClassPostService);
    create(createClassPostDto: CreateClassPostDto, user: CurrentUserPayload): Promise<{
        createdBy: {
            name: string;
            role: import(".prisma/client").$Enums.UserRole | null;
        };
    } & {
        id: string;
        createdAt: Date;
        tenantId: string;
        createdById: string;
        classSectionId: string;
        content: string;
        mediaUrl: string | null;
    }>;
    findAll(classSectionId: string, user: CurrentUserPayload): Promise<({
        createdBy: {
            name: string;
            role: import(".prisma/client").$Enums.UserRole | null;
        };
    } & {
        id: string;
        createdAt: Date;
        tenantId: string;
        createdById: string;
        classSectionId: string;
        content: string;
        mediaUrl: string | null;
    })[]>;
    remove(id: string, user: CurrentUserPayload): Promise<{
        id: string;
        createdAt: Date;
        tenantId: string;
        createdById: string;
        classSectionId: string;
        content: string;
        mediaUrl: string | null;
    }>;
}
