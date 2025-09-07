"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Trash2, Plus, Calendar, Briefcase, GraduationCap, FileUser  } from "lucide-react"
import { supabase } from "@/app/supabase/supabase-client"

export default function TodoApp() {
  // State untuk form tambah task
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState("")
  const [newDescription, setNewDescription] = useState("")
  const [newCategory, setNewCategory] = useState("personal")
  const [newPriority, setNewPriority] = useState("low")
  const [newDueDate, setNewDueDate] = useState("")
  const [filter, setFilter] = useState("all")

  // State untuk edit task
  const [editTaskId, setEditTaskId] = useState(null)
  const [editTitle, setEditTitle] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [editCategory, setEditCategory] = useState("")
  const [editPriority, setEditPriority] = useState("")
  const [editDueDate, setEditDueDate] = useState("")

  // READ: Ambil data dari Supabase saat pertama load
  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    const { data, error } = await supabase
      .from("todolistnaufal")
      .select("*")
      .order("id", { ascending: false })

    if (!error) setTasks(data)
    else console.error(error)
  }

  // CREATE: Tambah task baru
  const addTask = async () => {
    if (newTask.trim()) {
      const { error } = await supabase.from("todolistnaufal").insert([
        {
          title: newTask,
          description: newDescription || "-",
          category: newCategory,
          priority: newPriority,
          status: "pending",
          due_date: newDueDate || new Date().toISOString().split("T")[0],
        },
      ])

      if (!error) {
        fetchTasks()
        setNewTask("")
        setNewDescription("")
        setNewDueDate("")
      } else {
        console.error(error)
      }
    }
  }

  // UPDATE: Edit task
  const updateTask = async (id) => {
    const { error } = await supabase
      .from("todolistnaufal")
      .update({
        title: editTitle,
        description: editDescription,
        category: editCategory,
        priority: editPriority,
        due_date: editDueDate,
      })
      .eq("id", id)

    if (!error) {
      fetchTasks()
      setEditTaskId(null)
    } else {
      console.error(error)
    }
  }

  // UPDATE: Toggle selesai/belum
  const toggleTask = async (id, currentStatus) => {
    const newStatus = currentStatus === "completed" ? "pending" : "completed"
    const { error } = await supabase
      .from("todolistnaufal")
      .update({ status: newStatus })
      .eq("id", id)

    if (!error) fetchTasks()
    else console.error(error)
  }

  // DELETE: Hapus task
  const deleteTask = async (id) => {
    const { error } = await supabase.from("todolistnaufal").delete().eq("id", id)
    if (!error) fetchTasks()
    else console.error(error)
  }

  // Filter
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.status === "completed"
    if (filter === "pending") return task.status !== "completed"
    if (["pekerjaan", "kuliah", "personal"].includes(filter)) return task.category === filter
    return true
  })

  const completedCount = tasks.filter((t) => t.status === "completed").length
  const totalCount = tasks.length

  // Utility tampilan
  const getCategoryIcon = (category) => {
    switch (category) {
      case "pekerjaan":
        return <Briefcase className="w-4 h-4" />
      case "kuliah":
        return <GraduationCap className="w-4 h-4" />
      case "personal":
        return <FileUser className="w-4 h-4" />
      default:
        return <FileUser className="w-4 h-4" />
    }
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case "pekerjaan":
        return "bg-primary text-primary-foreground"
      case "kuliah":
        return "bg-secondary text-secondary-foreground"
      case "personal":
        return "bg-accent text-accent-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 text-balance">📝 To-Do List Manager</h1>
          <p className="text-muted-foreground text-lg">
            Kelola tugas, jadwal kuliah, dan pekerjaan Anda dengan mudah
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Tugas</p>
                  <p className="text-2xl font-bold text-foreground">{totalCount}</p>
                </div>
                <Calendar className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Selesai</p>
                  <p className="text-2xl font-bold text-primary">{completedCount}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground text-sm font-bold">✓</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Tersisa</p>
                  <p className="text-2xl font-bold text-secondary">{totalCount - completedCount}</p>
                </div>
                <FileUser className="w-8 h-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Add Task Form */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Tambah Tugas Baru
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              {/* FORM JUDUL */}
              <Input
                placeholder="Masukkan judul tugas..."
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
              />
              {/* FORM DESKRIPSI */}
              <Input
                placeholder="Masukkan deskripsi tugas..."
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
              />
              {/* FORM PRIORITY */}
                <Select value={newPriority} onValueChange={setNewPriority}>
                  <SelectTrigger className="w-full md:w-40">
                    <SelectValue placeholder="PILIH PRIORITAS" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">SANTUI</SelectItem>
                    <SelectItem value="Medium">SEDANG</SelectItem>
                    <SelectItem value="high">PRIORITAS</SelectItem>
                  </SelectContent>
                </Select>
              {/* FORM KATEGORI */}
              <div className="flex flex-col md:flex-row gap-4">
                <Select value={newCategory} onValueChange={setNewCategory}>
                  <SelectTrigger className="w-full md:w-40">
                    <SelectValue placeholder="Pilih kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="personal">Personal</SelectItem>
                    <SelectItem value="pekerjaan">Pekerjaan</SelectItem>
                    <SelectItem value="kuliah">Kuliah</SelectItem>
                  </SelectContent>
                </Select>

                <Input
                  type="date"
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  className="w-full md:w-40"
                />

                <Button onClick={addTask} className="w-full md:w-auto">
                  <Plus className="w-4 h-4 mr-2" />
                  Tambah
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-6">
          <Button variant={filter === "all" ? "default" : "outline"} onClick={() => setFilter("all")} size="sm">
            Semua ({totalCount})
          </Button>
          <Button variant={filter === "pending" ? "default" : "outline"} onClick={() => setFilter("pending")} size="sm">
            Belum Selesai ({totalCount - completedCount})
          </Button>
          <Button variant={filter === "completed" ? "default" : "outline"} onClick={() => setFilter("completed")} size="sm">
            Selesai ({completedCount})
          </Button>
          <Button variant={filter === "pekerjaan" ? "default" : "outline"} onClick={() => setFilter("pekerjaan")} size="sm">
            Pekerjaan
          </Button>
          <Button variant={filter === "kuliah" ? "default" : "outline"} onClick={() => setFilter("kuliah")} size="sm">
            Kuliah
          </Button>
          <Button variant={filter === "personal" ? "default" : "outline"} onClick={() => setFilter("personal")} size="sm">
            Personal
          </Button>
        </div>

        {/* Tasks List */}
        <div className="space-y-3">
          {filteredTasks.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <div className="text-6xl mb-4">📋</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {filter === "all" ? "Belum ada tugas" : `Tidak ada tugas ${filter}`}
                </h3>
                <p className="text-muted-foreground">
                  {filter === "all"
                    ? "Tambahkan tugas pertama Anda untuk memulai!"
                    : "Coba ubah filter untuk melihat tugas lainnya."}
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredTasks.map((task) => (
              <Card
                key={task.id}
                className={`transition-all duration-200 hover:shadow-md ${
                  task.status === "completed" ? "opacity-75" : ""
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <Checkbox
                      checked={task.status === "completed"}
                      onCheckedChange={() => toggleTask(task.id, task.status)}
                      className="flex-shrink-0 bg-gray-200"
                    />

                    <div className="flex-1 min-w-0">
                      {editTaskId === task.id ? (
                        <>
                          <Input
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            className="mb-2"
                          />
                          <Input
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                            className="mb-2"
                          />
                          <Select value={editCategory} onValueChange={setEditCategory}>
                            <SelectTrigger className="w-full mb-2">
                              <SelectValue placeholder="Pilih kategori" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="personal">Personal</SelectItem>
                              <SelectItem value="pekerjaan">Pekerjaan</SelectItem>
                              <SelectItem value="kuliah">Kuliah</SelectItem>
                            </SelectContent>
                          </Select>
                          <Select value={editPriority} onValueChange={setEditPriority}>
                            <SelectTrigger className="w-full mb-2">
                              <SelectValue placeholder="Pilih prioritas" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">Santui</SelectItem>
                              <SelectItem value="medium">Sedang</SelectItem>
                              <SelectItem value="high">Prioritas</SelectItem>
                            </SelectContent>
                          </Select>
                          <Input
                            type="date"
                            value={editDueDate}
                            onChange={(e) => setEditDueDate(e.target.value)}
                            className="mb-2"
                          />
                          <Button size="sm" onClick={() => updateTask(task.id)} className="mr-2">
                            Simpan
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => setEditTaskId(null)}>
                            Batal
                          </Button>
                        </>
                      ) : (
                        <>
                          <p
                            className={`text-foreground ${
                              task.status === "completed" ? "line-through text-muted-foreground" : ""
                            }`}
                          >
                            {task.title}
                          </p>
                          <p className="text-sm text-muted-foreground">{task.description}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Deadline:{" "}
                            {task.due_date
                              ? new Date(task.due_date).toLocaleDateString("id-ID")
                              : "-"}
                          </p>
                        </>
                      )}
                    </div>

                    <Badge
                      className={`${getCategoryColor(task.category)} flex items-center gap-1 flex-shrink-0`}
                    >
                      {getCategoryIcon(task.category)}
                      {task.category === "pekerjaan"
                        ? "Pekerjaan"
                        : task.category === "kuliah"
                        ? "Kuliah"
                        : "Personal"}
                    </Badge>

                    {editTaskId === task.id ? null : (
                      <>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setEditTaskId(task.id)
                            setEditTitle(task.title)
                            setEditDescription(task.description)
                            setEditCategory(task.category)
                            setEditPriority(task.priority)
                            setEditDueDate(task.due_date || "")
                          }}
                          className="text-blue-500 hover:text-blue-600 hover:bg-blue-100"
                        >
                          ✏️
                        </Button>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteTask(task.id)}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-muted-foreground">
          <p className="text-sm">Dibuat dengan ❤️ untuk NAUFAL</p>
        </div>
      </div>
    </div>
  )
}
