package com.bookstore.admin.dto;

public class AdminRentalDTO {

    private String id;
    private String user;
    private String book;
    private String rentDate;
    private String dueDate;
    private String status;

    public AdminRentalDTO() {
    }

    public AdminRentalDTO(String id, String user, String book,
                          String rentDate, String dueDate, String status) {
        this.id = id;
        this.user = user;
        this.book = book;
        this.rentDate = rentDate;
        this.dueDate = dueDate;
        this.status = status;
    }

    // getters & setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getUser() {
        return user;
    }

    public void setUser(String user) {
        this.user = user;
    }

    public String getBook() {
        return book;
    }

    public void setBook(String book) {
        this.book = book;
    }

    public String getRentDate() {
        return rentDate;
    }

    public void setRentDate(String rentDate) {
        this.rentDate = rentDate;
    }

    public String getDueDate() {
        return dueDate;
    }

    public void setDueDate(String dueDate) {
        this.dueDate = dueDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
