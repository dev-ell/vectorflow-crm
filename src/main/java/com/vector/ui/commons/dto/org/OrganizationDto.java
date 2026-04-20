package com.vector.ui.commons.dto.org;

import java.util.Date;

import lombok.Data;

@Data
public class OrganizationDto {
    private Long id;
    private String name;
    private String industryName;
    private Long industryTypeId;
    private String ownerName;
    private Long ownerId;
    private String mobile;
    private String email;
    private String webUrl;
    private String address;
    private String city;
    private String state;
    private String country;
    private String timeZone;
    private Date createdAt;
    private Date updatedAt;
    private boolean status;

}
