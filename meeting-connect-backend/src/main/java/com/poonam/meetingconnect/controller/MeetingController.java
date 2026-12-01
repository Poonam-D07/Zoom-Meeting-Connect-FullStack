
package com.poonam.meetingconnect.controller;

import com.poonam.meetingconnect.dto.MeetingRequest;
import com.poonam.meetingconnect.service.MeetingService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/meetings")
@RequiredArgsConstructor
public class MeetingController {

    private final MeetingService meetingService;

    @PostMapping("/join")
    public ResponseEntity<String> joinMeeting(
            @Valid @RequestBody MeetingRequest request) {

        String meetingUrl = meetingService.validateMeetingUrl(
                request.getMeetingUrl()
        );

        return ResponseEntity.ok(meetingUrl);
    }
}
