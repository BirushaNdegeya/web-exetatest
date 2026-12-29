export type DeletionRequestType = "all" | "selected" | "anonymize";

export type DeletionDataFlags = {
  progress: boolean;
  quizHistory: boolean;
  personalInfo: boolean;
  localData: boolean;
};

export type DataDeletionRequest = {
  email: string;
  requestType: DeletionRequestType;
  dataToDelete: DeletionDataFlags;
  reason: string;
  confirmUnderstanding: true;
  accountEmail: string;
  platform: "web";
  company: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isEmail(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  );
}

export function isDataDeletionRequest(
  value: unknown,
): value is DataDeletionRequest {
  if (!isRecord(value) || !isRecord(value.dataToDelete)) return false;

  const { dataToDelete } = value;
  const hasValidFlags = [
    dataToDelete.progress,
    dataToDelete.quizHistory,
    dataToDelete.personalInfo,
    dataToDelete.localData,
  ].every((flag) => typeof flag === "boolean");

  const validRequestType =
    value.requestType === "all" ||
    value.requestType === "selected" ||
    value.requestType === "anonymize";

  const hasSelectedData = [
    dataToDelete.progress,
    dataToDelete.quizHistory,
    dataToDelete.personalInfo,
    dataToDelete.localData,
  ].some((flag) => flag === true);

  return (
    isEmail(value.email) &&
    isEmail(value.accountEmail) &&
    validRequestType &&
    hasValidFlags &&
    (value.requestType !== "selected" || hasSelectedData) &&
    typeof value.reason === "string" &&
    value.reason.length <= 2000 &&
    value.confirmUnderstanding === true &&
    value.platform === "web" &&
    typeof value.company === "string" &&
    value.company.length <= 200
  );
}
