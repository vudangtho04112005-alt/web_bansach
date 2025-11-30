package com.bookstore.admin.dto;

import java.util.List;

public class AdminOrderDTO {

    private String code;
    private String user;
    private double total;
    private String date;
    private String status;
    private List<AdminOrderItemDTO> items;

    public AdminOrderDTO() {
    }

    public AdminOrderDTO(String code, String user, double total, String date, String status,
                         List<AdminOrderItemDTO> items) {
        this.code = code;
        this.user = user;
        this.total = total;
        this.date = date;
        this.status = status;
        this.items = items;
    }

    // getters & setters
    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getUser() {
        return user;
    }

    public void setUser(String user) {
        this.user = user;
    }

    public double getTotal() {
        return total;
    }

    public void setTotal(double total) {
        this.total = total;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public List<AdminOrderItemDTO> getItems() {
        return items;
    }

    public void setItems(List<AdminOrderItemDTO> items) {
        this.items = items;
    }
}
