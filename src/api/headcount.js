export async function uploadImageForCount(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch("http://127.0.0.1:8000/detect", {
    method: "POST",
    body: formData,
  });

  const data = await res.json();
  console.log("🔥 Frontend received from backend:", data);

  return {
    count: data.count,     // ✔ MUST match backend key
    boxes: data.boxes ?? []
  };
}
