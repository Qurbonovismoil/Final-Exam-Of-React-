import axios from "axios";

const BASE_URL = "https://backendaijob.onrender.com";

export interface SkillGapResponse {
  matchingSkills: string[];
  missingSkills: string[];
}

export const getSkillGap = async (userId: number, jobId: number): Promise<SkillGapResponse> => {
  const token = localStorage.getItem("token");
  const { data } = await axios.get(`${BASE_URL}/api/Ai/skill-gap/${userId}/${jobId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return data;
};
