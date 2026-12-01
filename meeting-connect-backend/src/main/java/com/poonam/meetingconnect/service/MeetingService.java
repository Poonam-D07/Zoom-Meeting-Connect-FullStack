package com.poonam.meetingconnect.service;

import org.springframework.stereotype.Service;

import java.net.URI;

@Service
public class MeetingService {
    public  String validateMeetingUrl(String meetingUrl){
        try{
            URI uri = URI.create(meetingUrl);
            //only meeting zoom link allow
            if(! "https".equalsIgnoreCase(uri.getScheme())
            || uri.getHost() == null
            ||!(uri.getHost().equalsIgnoreCase("zoom.us")
            || uri.getHost().toLowerCase().endsWith(".zoom.us"))){
                throw new IllegalArgumentException("Invalid Zoom meeting link");
            }
            return uri.toString();
        }catch (IllegalArgumentException ex){
            throw new IllegalArgumentException("Invalid Zoom meeting link");
        }
    }
}

