import { Prisma } from "@prisma/client";

export class AthleteROIScoreDTO {
  id?: string;
  followers?: Prisma.Decimal;
  engagementRate?: Prisma.Decimal;
  pastAppearances?: Prisma.Decimal;
  upcomingActivity?: Prisma.Decimal;
  endorsementCount?: Prisma.Decimal;
  mediaCoverage?: Prisma.Decimal;
  successPotential?: Prisma.Decimal;
  affinityIndex?: Prisma.Decimal;
  brandSafety?: Prisma.Decimal;
  marketability?: Prisma.Decimal;
  athleteId?: string;

  static toResponse(data: any): AthleteROIScoreDTO {
    const dto = new AthleteROIScoreDTO();
    dto.id = data.id?.toString();
    dto.followers = data.followers;
    dto.engagementRate = data.engagement_rate;
    dto.pastAppearances = data.past_appearances;
    dto.upcomingActivity = data.upcoming_activity;
    dto.endorsementCount = data.endorsement_count;
    dto.mediaCoverage = data.media_coverage;
    dto.successPotential = data.success_potential;
    dto.affinityIndex = data.affinity_index;
    dto.brandSafety = data.brand_safety;
    dto.marketability = data.marketability;
    dto.athleteId = data.athlete_id?.toString();
    return dto;
  }
}