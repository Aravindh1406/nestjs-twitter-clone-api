import { SetMetadata } from '@nestjs/common';
export const AllowAnonymus = () => {
    return SetMetadata('isPublic', true);
}