import 'dotenv/config';

const MOODLE_TOKEN: string = process.env.MOODLE_TOKEN ?? '';
const moodleService = `http://localhost/webservice/rest/server.php?wstoken=${MOODLE_TOKEN}&moodlewsrestformat=json&`;

export async function getClassListFromMoodle(userID: number) {
    const moodleFunction = 'core_enrol_get_users_courses';
    const moodleURL = `${moodleService}&wsfunction=${moodleFunction}&userid=${userID.toString()}`;

    // Fetches the class list from a user using the Moodle token and user id. 
	// This tries to fetch from the data cache before getting it from Moodle.
	const response = await fetch(moodleURL, {cache: "no-cache"});
	
	if (!response.ok) {
		throw new Error("Failed to fetch data");
	}

	return response.json();
}
