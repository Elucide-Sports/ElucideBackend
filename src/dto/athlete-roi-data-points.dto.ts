import { Prisma } from "@prisma/client";

export class AthleteROIDataPointsDTO {
  id?: string;
  followers?: number;
  engagementRate?: Prisma.Decimal;
  pastAppearances?: Prisma.Decimal;
  upcomingTier1Appearances?: number;
  upcomingTier2Appearances?: number;
  upcomingTier3Appearances?: number;
  upcomingTier4Appearances?: number;
  endorsementsCount?: number;
  onlineMentions?: number;
  currentFormScore?: Prisma.Decimal;
  fitnessScore?: Prisma.Decimal;
  careerStageScore?: Prisma.Decimal;
  coachSupportScore?: Prisma.Decimal;
  affinityIndexScore?: Prisma.Decimal;
  brandSafetyScore?: Prisma.Decimal;
  marketabilityScore?: Prisma.Decimal;
  createdDate?: Date;
  modifiedDate?: Date;
  athleteId?: string;

  static toResponse(data: any): AthleteROIDataPointsDTO {
    const dto = new AthleteROIDataPointsDTO();
    dto.id = data.id?.toString();
    dto.followers = data.followers;
    dto.engagementRate = data.engagement_rate;
    dto.pastAppearances = data.past_appearances;
    dto.upcomingTier1Appearances = data.upcoming_tier1_appearances;
    dto.upcomingTier2Appearances = data.upcoming_tier2_appearances;
    dto.upcomingTier3Appearances = data.upcoming_tier3_appearances;
    dto.upcomingTier4Appearances = data.upcoming_tier4_appearances;
    dto.endorsementsCount = data.endorsements_count;
    dto.onlineMentions = data.online_mentions;
    dto.currentFormScore = data.current_form_score;
    dto.fitnessScore = data.fitness_score;
    dto.careerStageScore = data.career_stage_score;
    dto.coachSupportScore = data.coach_support_score;
    dto.affinityIndexScore = data.affinity_index_score;
    dto.brandSafetyScore = data.brand_safety_score;
    dto.marketabilityScore = data.marketability_score;
    dto.createdDate = data.created_date;
    dto.modifiedDate = data.modified_date;
    dto.athleteId = data.athlete_id?.toString();
    return dto;
  }
}