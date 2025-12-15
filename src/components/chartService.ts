export const getRetro = async ()=>{
    const res = await fetch("/Retrospective_Export.json");
    const json = await res.json();
    return json;
}