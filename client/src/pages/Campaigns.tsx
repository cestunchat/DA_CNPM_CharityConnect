import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import CampaignCard from "@/components/CampaignCard";
import { Search } from "lucide-react";

export default function Campaigns() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"ongoing" | "completed">("ongoing");

  const { data: campaigns, isLoading } = useQuery({
    queryKey: ["/api/campaigns"],
    queryFn: async () => {
      const response = await fetch('/api/campaigns');
      return response.json();
    },
  });

  const { data: categories } = useQuery({
    queryKey: ["/api/categories"],
    queryFn: async () => {
      const response = await fetch('/api/categories');
      return response.json();
    },
  });

  const filteredCampaigns = campaigns?.filter((campaign: any) => {
    const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      campaign.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || campaign.category.id.toString() === selectedCategory;
    return matchesSearch && matchesCategory;
  }) || [];

  const ongoingCampaigns = filteredCampaigns.filter((c: any) => c.status?.toLowerCase() !== "completed");
  const completedCampaigns = filteredCampaigns.filter((c: any) => c.status?.toLowerCase() === "completed");

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-4">Tất cả chiến dịch</h1>
        <p className="text-neutral-600 mb-6">
          Khám phá các chiến dịch ý nghĩa đang tạo nên sự thay đổi tích cực.
        </p>

        {/* Tìm kiếm và lọc */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Tìm kiếm chiến dịch..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Tất cả danh mục" />
            </SelectTrigger>
            <SelectContent>
              {categories?.map((category: any) => (
                <SelectItem key={category.id} value={category.id.toString()}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Số lượng kết quả */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-neutral-600">
            Đang hiển thị {filteredCampaigns.length} chiến dịch
          </p>
          {(searchTerm || selectedCategory) && (
            <Button
              variant="ghost"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("");
              }}
            >
              Xóa bộ lọc
            </Button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8">
        <Button
          variant={activeTab === "ongoing" ? "default" : "outline"}
          onClick={() => setActiveTab("ongoing")}
        >
          Đang thực hiện
        </Button>
        <Button
          variant={activeTab === "completed" ? "default" : "outline"}
          onClick={() => setActiveTab("completed")}
        >
          Đã hoàn thành
        </Button>
      </div>

      {/* Nội dung tab */}
      {activeTab === "ongoing" ? (
        <div>
          <h2 className="text-xl font-semibold mb-4 text-primary">Chiến dịch đang thực hiện</h2>
          {ongoingCampaigns.length === 0 ? (
            <div className="text-center py-8 text-neutral-500">Không có chiến dịch nào đang thực hiện</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ongoingCampaigns.map((campaign: any) => (
                <CampaignCard key={campaign.id} campaign={campaign} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div>
          <h2 className="text-xl font-semibold mb-4 text-green-600">Chiến dịch đã hoàn thành</h2>
          {completedCampaigns.length === 0 ? (
            <div className="text-center py-8 text-neutral-500">Chưa có chiến dịch nào hoàn thành</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {completedCampaigns.map((campaign: any) => (
                <CampaignCard key={campaign.id} campaign={campaign} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}