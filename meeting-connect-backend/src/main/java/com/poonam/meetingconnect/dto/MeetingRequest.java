package com.poonam.meetingconnect.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class MeetingRequest {

    @NotBlank(message = "Meeting link is required")
    private String meetingUrl;
}
