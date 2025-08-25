package com.hackathon.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApplyDTO {

    private String fullName;
    private String email;
    private String role;
    private String domain;
    private String experience;
    private String incedoID;

}
