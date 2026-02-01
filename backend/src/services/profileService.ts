import { profileRepository } from '@/repositories/profileRepository';
import { CreateProfileDTO, UpdateProfileDTO } from '@/validators/profileValidator';

export class ProfileService {
  async getProfile(userId: string) {
    // TODO: Implement getProfile
  }

  async createProfile(userId: string, data: CreateProfileDTO) {
    // TODO: Implement createProfile
  }

  async updateProfile(userId: string, data: UpdateProfileDTO) {
    // TODO: Implement updateProfile
  }

  async deleteProfile(userId: string) {
    // TODO: Implement deleteProfile
  }
}

export const profileService = new ProfileService();
