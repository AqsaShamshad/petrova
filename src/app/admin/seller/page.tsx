// app/dashboard/admin/sellers/page.tsx
"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
// import { CheckCircle, XCircle, Clock, Ban } from "lucide-react";

interface Seller {
  id: string;
  name: string;
  email: string;
  shopName: string;
  shopDescription: string;
  phoneNumber: string;
  address: string;
  sellerStatus: string;
  createdAt: string;
  _count: {
    products: number;
  };
}

export default function AdminSellersPage() {
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("PENDING");

  useEffect(() => {
    fetchSellers();
  }, [filter]);

  const fetchSellers = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filter) params.append("status", filter);

      const res = await fetch(`/api/admin/sellers?${params}`);
      if (res.ok) {
        const data = await res.json();
        setSellers(data);
      }
    } catch (error) {
      console.error("Error fetching sellers:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateSellerStatus = async (sellerId: string, status: string) => {
    if (!confirm(`Are you sure you want to ${status.toLowerCase()} this seller?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/sellers/${sellerId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sellerStatus: status }),
      });

      if (res.ok) {
        toast.success(`Seller ${status.toLowerCase()} successfully!`);
        fetchSellers();
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to update seller status");
      }
    } catch (error) {
      console.error("Error updating seller:", error);
      toast.error("Failed to update seller status");
    }
  };

  // const getStatusIcon = (status: string) => {
  //   switch (status) {
  //     case "PENDING":
  //       return <Clock className="w-5 h-5 text-yellow-600" />;
  //     case "APPROVED":
  //       return <CheckCircle className="w-5 h-5 text-green-600" />;
  //     case "REJECTED":
  //       return <XCircle className="w-5 h-5 text-red-600" />;
  //     case "SUSPENDED":
  //       return <Ban className="w-5 h-5 text-gray-600" />;
  //     default:
  //       return null;
  //   }
  // };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-800";
      case "APPROVED":
        return "bg-green-100 text-green-800";
      case "REJECTED":
        return "bg-red-100 text-red-800";
      case "SUSPENDED":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Seller Management</h1>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="flex border-b">
            {["PENDING", "APPROVED", "REJECTED", "SUSPENDED", ""].map((status) => (
              <button
                key={status || "all"}
                onClick={() => setFilter(status)}
                className={`px-6 py-3 text-sm font-medium transition-colors ${
                  filter === status
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {status || "All"}
              </button>
            ))}
          </div>
        </div>

        {/* Sellers List */}
        {sellers.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <p className="text-gray-500">No sellers found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sellers.map((seller) => (
              <div
                key={seller.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {seller.shopName || seller.name}
                        </h3>
                        <span
                          className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                            seller.sellerStatus
                          )}`}
                        >
                          {/* {getStatusIcon(seller.sellerStatus)} */}
                          {seller.sellerStatus}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{seller.email}</p>
                      {seller.phoneNumber && (
                        <p className="text-sm text-gray-600">{seller.phoneNumber}</p>
                      )}
                    </div>

                    <div className="text-right">
                      <p className="text-sm text-gray-500">Products</p>
                      <p className="text-2xl font-bold text-blue-600">
                        {seller._count.products}
                      </p>
                    </div>
                  </div>

                  {seller.shopDescription && (
                    <div className="mb-4">
                      <p className="text-sm text-gray-500 mb-1">Shop Description</p>
                      <p className="text-sm text-gray-900">{seller.shopDescription}</p>
                    </div>
                  )}

                  {seller.address && (
                    <div className="mb-4">
                      <p className="text-sm text-gray-500 mb-1">Address</p>
                      <p className="text-sm text-gray-900">{seller.address}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t">
                    <p className="text-sm text-gray-500">
                      Registered on{" "}
                      {new Date(seller.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>

                    <div className="flex gap-2">
                      {seller.sellerStatus === "PENDING" && (
                        <>
                          <button
                            onClick={() =>
                              updateSellerStatus(seller.id, "APPROVED")
                            }
                            className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() =>
                              updateSellerStatus(seller.id, "REJECTED")
                            }
                            className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700"
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {seller.sellerStatus === "APPROVED" && (
                        <button
                          onClick={() =>
                            updateSellerStatus(seller.id, "SUSPENDED")
                          }
                          className="px-4 py-2 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700"
                        >
                          Suspend
                        </button>
                      )}

                      {(seller.sellerStatus === "REJECTED" ||
                        seller.sellerStatus === "SUSPENDED") && (
                        <button
                          onClick={() =>
                            updateSellerStatus(seller.id, "APPROVED")
                          }
                          className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700"
                        >
                          Reactivate
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}