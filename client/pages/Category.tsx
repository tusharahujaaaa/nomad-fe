import { useState, useEffect } from "react";
import type { Transaction } from "./Transactions";
import { useNavigate } from "react-router-dom";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { addCategory, editCategory, getCategory } from "@/services/category";

interface Category {
  id: string;
  userId: string;
  name: string;
  type: string;
  isDefault: Boolean;
  user: any;
  budgets: string;
  transaction: Transaction[];
}

export default function Category() {
  const navigate = useNavigate();
  const [category, setCategory] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [showCatrgoryForm, setShowCatrgoryForm] = useState(true);
  const [categoryLoader, setCategoryLoader] = useState(false);
  const [editId, setEditId] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }
    const fetchData = async () => {
      try {
        const res = await getCategory();
        setCategory(res.data.data);
      } catch (err) {}
    };
    fetchData();
  }, []);

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setCategoryLoader(true);

    try {
      let res;
      if (editId) res = await editCategory(editId, { name, type });
      else res = await addCategory({ name, type });
      resetCategoryForm();
      setCategoryLoader(false);
      setCategory([...category, res.data.data]);
      setShowCatrgoryForm(false);
    } catch (error) {
      setCategoryLoader(false);
    }
  };

  const handleEdit = (cat: Category) => {
    setName(cat.name);
    setType(cat.type);
    setEditId(cat.id);
    setShowCatrgoryForm(true);
  };

  const resetCategoryForm = () => {
    setName("");
    setType("");
  };
  return (
    <div className="max-w-4xl space-y-6">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Categories</h1>
        <p className="text-muted-foreground">Manage your categories</p>
      </div>

      {/* ADD CATEGORY BUTTON */}
      <div className=" gap-3">
        <Button
          className="flex h-10 text-base font-semibold mb-2"
          onClick={() => setShowCatrgoryForm(!showCatrgoryForm)}
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Category
        </Button>
        {/* CATEGORY FORM */}
        {showCatrgoryForm && (
          <Card className="border-primary/10 bg-primary/5">
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-4">Add Category</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Name
                    </label>
                    <Input
                      type="text"
                      placeholder="Enter Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-10"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Type
                    </label>
                    <Select value={type} onValueChange={setType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Type" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="income">Income</SelectItem>
                        <SelectItem value="expense">Expense</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button type="submit" onClick={handleAddCategory}>
                    {categoryLoader ? "Adding..." : "Add Category"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => resetCategoryForm()}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </Card>
        )}
      </div>

      {/* CATEGORY LIST */}
      <Card className="border-primary/10">
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">Categories</h3>
          <div className="space-y-4">
            {category.map((cat) => (
              <div key={cat.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{cat.name}</p>
                  <p className="text-xs text-muted-foreground">{cat.type}</p>
                </div>
                <div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(cat)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
