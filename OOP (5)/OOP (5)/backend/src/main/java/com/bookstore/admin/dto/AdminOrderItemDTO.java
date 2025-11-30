package com.bookstore.admin.dto;

public class AdminOrderItemDTO {

    private String title;
    private int qty;
    private double price;

    public AdminOrderItemDTO() {
    }

    public AdminOrderItemDTO(String title, int qty, double price) {
        this.title = title;
        this.qty = qty;
        this.price = price;
    }

    // getters & setters
    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public int getQty() {
        return qty;
    }

    public void setQty(int qty) {
        this.qty = qty;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }
}
