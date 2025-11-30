package com.bookstore.admin.dto;

public class AdminDashboardStatsDTO {

    private int totalProducts;
    private int totalOrders;
    private double totalRevenue;
    private int totalRentals;

    public AdminDashboardStatsDTO() {
    }

    public AdminDashboardStatsDTO(int totalProducts, int totalOrders,
                                  double totalRevenue, int totalRentals) {
        this.totalProducts = totalProducts;
        this.totalOrders = totalOrders;
        this.totalRevenue = totalRevenue;
        this.totalRentals = totalRentals;
    }

    // getters & setters
    public int getTotalProducts() {
        return totalProducts;
    }

    public void setTotalProducts(int totalProducts) {
        this.totalProducts = totalProducts;
    }

    public int getTotalOrders() {
        return totalOrders;
    }

    public void setTotalOrders(int totalOrders) {
        this.totalOrders = totalOrders;
    }

    public double getTotalRevenue() {
        return totalRevenue;
    }

    public void setTotalRevenue(double totalRevenue) {
        this.totalRevenue = totalRevenue;
    }

    public int getTotalRentals() {
        return totalRentals;
    }

    public void setTotalRentals(int totalRentals) {
        this.totalRentals = totalRentals;
    }
}
