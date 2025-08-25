package com.hackathon.service;

import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.Future;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.annotation.Async;
import org.springframework.scheduling.annotation.AsyncResult;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientResponseException;
import org.springframework.web.client.RestTemplate;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hackathon.DTO.CreateIdeaDTO;
import com.hackathon.model.Idea;
import com.hackathon.repository.IdeaRepo;

@Service
public class KeywordService {

    @Autowired
    private IdeaRepo ideaRepo;
    @Value("${app.timeline.enabled}")
    private boolean timelineEnabled;

    @Autowired
    private HelperService helperService;

    @Async
    public void extractKeywords(Idea idea, String text, boolean edit) { // Replace with your Flask app's URL

        String url = "http://127.0.0.1:5000/extract_keywords";

        Map<String, String> requestBody = new HashMap<>();
        requestBody.put("text", text);

        RestTemplate restTemplate = new RestTemplate();
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<Map<String, String>> requestEntity = new HttpEntity<>(requestBody, headers);

        try {
            ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.POST, requestEntity, String.class);
            String responseBody = response.getBody();
            System.out.println(response.getBody());
            ObjectMapper objectMapper = new ObjectMapper();
            try {
                Map<String, String> keywordMap = objectMapper.readValue(responseBody, Map.class);
                // idea.setKeywords(keywordMap.get(keywordMap));

                Set<String> uniqueValues = new HashSet<>(keywordMap.values());
                StringBuilder valueString = new StringBuilder();

                for (String value : uniqueValues) {
                    valueString.append(value).append(","); // Add comma delimiter
                }

                if (valueString.length() > 0) {
                    valueString.deleteCharAt(valueString.length() - 1);
                }

                String joinedValues = valueString.toString();

                System.out.println(joinedValues);

                idea.setKeywords(joinedValues);

                ideaRepo.saveAndFlush(idea);

                if (!edit) {
                    if (timelineEnabled == false) {
                        helperService.assignIdeasToPanel();
                    } else {
                        ideaRepo.saveAndFlush(idea);
                    }
                }

            } catch (JsonProcessingException e) {
                e.printStackTrace();
            } // Process the JSON response
        } catch (RestClientResponseException e) {
            System.out.println(e.getStackTrace());
        }
    }

}
