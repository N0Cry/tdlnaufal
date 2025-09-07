import { supabase } from "./supabase-client"

// CREATE
export async function createtodolistnaufal(todolistnaufal) {
  return await supabase.from("todolistnaufal").insert([todolistnaufal])
}

// READ
export async function gettodolistnaufal() {
  return await supabase.from("todolistnaufal").select("*").order("id", { ascending: true })
}

// UPDATE
export async function updatetodolistnaufal(id, todolistnaufal) {
  return await supabase.from("todolistnaufal").update(todolistnaufal).eq("id", id)
}

// DELETE
export async function deletetodolistnaufal(id) {
  return await supabase.from("todolistnaufal").delete().eq("id", id)
}
