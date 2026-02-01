export const API_ROUTES = {
  // Auth
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  LOGOUT: "/auth/logout",
  REFRESH_TOKEN: "/auth/refresh",

  // Profile
  PROFILE: "/profile",
  PROFILE_PUBLIC: "/profile/:userId",

  // Projects
  PROJECTS: "/projects",
  PROJECTS_ALL: "/projects/all",
  PROJECT_DETAIL: "/projects/:id",
  USER_PROJECTS: "/projects/user/my-projects",

  // Skills
  SKILLS: "/skills",
  SKILLS_BY_USER: "/skills/user/:userId",
  SKILL_DETAIL: "/skills/:id",

  // Experience
  EXPERIENCE: "/experience",
  EXPERIENCE_BY_USER: "/experience/user/:userId",
  EXPERIENCE_DETAIL: "/experience/:id",

  // Contact
  CONTACT: "/contact",
  CONTACT_MESSAGES: "/contact/messages",
  CONTACT_MESSAGE_DETAIL: "/contact/messages/:id",
};

export const SKILL_LEVELS = {
  BEGINNER: "Beginner",
  INTERMEDIATE: "Intermediate",
  ADVANCED: "Advanced",
  EXPERT: "Expert",
};

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

export const MESSAGES = {
  // Success
  FETCH_SUCCESS: "Lấy dữ liệu thành công",
  CREATE_SUCCESS: "Tạo thành công",
  UPDATE_SUCCESS: "Cập nhật thành công",
  DELETE_SUCCESS: "Xóa thành công",
  LOGIN_SUCCESS: "Đăng nhập thành công",
  LOGOUT_SUCCESS: "Đăng xuất thành công",

  // Error
  FETCH_ERROR: "Lỗi khi lấy dữ liệu",
  CREATE_ERROR: "Lỗi khi tạo",
  UPDATE_ERROR: "Lỗi khi cập nhật",
  DELETE_ERROR: "Lỗi khi xóa",
  LOGIN_ERROR: "Lỗi khi đăng nhập",
  NOT_FOUND: "Không tìm thấy",
  UNAUTHORIZED: "Không có quyền truy cập",
  NETWORK_ERROR: "Lỗi kết nối mạng",
};
