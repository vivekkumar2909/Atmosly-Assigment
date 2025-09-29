export async function fetchLaunches() {
    const res = await fetch('https://api.spacexdata.com/v4/launches');
    if (!res.ok) throw new Error('Failed to fetch launches');
    // console.log(res.json());
    return res.json();
}
