import { Space } from "../types/space";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const SPACE_URL = `${BASE_URL}/api/space`;

export interface SpaceRequestDto {
  spaceId: number;
}

export const spaceApi = {
  getSpaceById: async (id: number): Promise<Space> => {
    const response = await fetch(`${SPACE_URL}/${id}`);

    if (!response.ok) {
      throw new Error(`스페이스 조회 실패: ${response.status}`);
    }

    const data: Space = await response.json();
    console.log("스페이스 조회 응답 본문:", data);
    return data;
  },
};
