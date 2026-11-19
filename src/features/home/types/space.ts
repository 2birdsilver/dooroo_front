export interface Space {
  id: number;
  userId: number; // user_id -> userId
  spaceName: string; // space_name -> spaceName
  statusMessage?: string | null; // status_message -> statusMessage
  introduction?: string | null; // introduction -> introduction
  profileImage?: string | null; // profile_image -> profileImage
  visibility: "PUBLIC" | "FOLLOWER" | "PRIVATE"; // 서버 응답에 맞춰 수정
  visitorCount: number; // visitor_count -> visitorCount
  createdAt: string; // Date -> string (JSON으로 올 때 string임)
  updatedAt: string; // Date -> string
  deletedAt?: string | null; // deleted_at -> deletedAt
}
