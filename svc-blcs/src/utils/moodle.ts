import 'dotenv/config';

const websiteLink = process.env.MOODLE_LINK ?? "";
const token = process.env.MOODLE_API_TOKEN ?? ""

export const moodleAPILink = `${websiteLink}?wstoken=${token}&moodlewsrestformat=json`;
