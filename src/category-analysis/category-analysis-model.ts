import { ServiceUnavailableException } from "@nestjs/common"
import { uiText } from "../common/i18n/request-language"
import type { PrismaService } from "../prisma/prisma.service"

export async function resolveCategoryAnalysisModel(prisma: Pick<PrismaService, "aiGatewayModel">): Promise<string> {
  const model = await prisma.aiGatewayModel.findFirst({
    where: {
      category: "CATEGORY_ANALYSIS",
      modality: "TEXT",
      execMode: "SYNC",
      enabled: true,
      gatewayActive: true,
    },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
    select: { publicId: true },
  })
  const publicId = model?.publicId.trim()
  if (!publicId) {
    throw new ServiceUnavailableException(
      uiText(
        "类目分析模型尚未配置或不可用，请联系管理员",
        "The category analysis model is unavailable. Contact an administrator."
      )
    )
  }
  return publicId
}
