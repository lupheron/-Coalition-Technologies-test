export const API_URL = process.env.NEXT_PUBLIC_API_URL || "";
export const AUTH_Username = process.env.NEXT_PUBLIC_API_USERNAME || "";
export const AUTH_Password = process.env.NEXT_PUBLIC_API_PASSWORD || "";

export const getAuthHeader = () => {
    const authString = `${AUTH_Username}:${AUTH_Password}`;
    const encodedAuth = typeof window !== 'undefined'
        ? window.btoa(authString)
        : Buffer.from(authString).toString('base64');
    return `Basic ${encodedAuth}`;
};

export const fetchPatients = async () => {
    const response = await fetch(API_URL, {
        headers: {
            "Authorization": getAuthHeader(),
        },
    });

    if (!response.ok) {
        throw new Error("Failed to fetch patients");
    }

    return response.json();
};
