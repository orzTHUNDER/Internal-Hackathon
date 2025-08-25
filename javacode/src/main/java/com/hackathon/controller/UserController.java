package com.hackathon.controller;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.annotation.RestController;

import com.hackathon.DTO.ApplyDTO;
import com.hackathon.DTO.LogInDTO;
import com.hackathon.DTO.PasswordDto;
import com.hackathon.config.TokenBlacklist;
import com.hackathon.model.Hackathon;
import com.hackathon.model.User;
import com.hackathon.repository.HackathonRepo;
import com.hackathon.service.TimeLineService;
import com.hackathon.service.UserService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;

import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.PutMapping;

@RestController
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private HackathonRepo hackathonRepo;

    @Autowired
    private TimeLineService timeLineService;

    @Value("${app.timeline.enabled}")
    private boolean timelineEnabled;

    @PostMapping("signup")
    public ResponseEntity<?> signUp(@Valid @RequestBody User user) {

        if (timelineEnabled) {
            ResponseEntity response = timeLineService.signUpLocking();
            if (response != null) {
                return response;
            } else {
                System.out.println(user);
                return userService.signUp(user);

            }
        }

        System.out.println(user);
        return userService.signUp(user);
    }

    @PostMapping("apply")
    public ResponseEntity<?> apply(@RequestBody ApplyDTO applyDTO) {

        if (timelineEnabled) {
            ResponseEntity response = timeLineService.applyLocking();
            if (response != null) {
                return response;
            } else {
                return userService.apply(applyDTO);
            }
        }
        // TODO: process POST request

        return userService.apply(applyDTO);
    }

    @PostMapping("login")
    public ResponseEntity<?> login(@RequestBody LogInDTO logInDTO) {

        return userService.login(logInDTO);

    }

    @GetMapping("allUser")
    public List<User> getAllUser() {
        return userService.retriveAllUser();
    }

    @GetMapping("userCheck/{id}")
    public ResponseEntity<?> userCheck(@PathVariable int id, HttpServletRequest request) {
        // String authorizationHeader = request.getHeader("Authorization");

        // if (authorizationHeader == null || !authorizationHeader.startsWith("Bearer
        // ")) {
        // System.out.println("Missing or invalid authorization header");
        // return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Missing or
        // invalid authorization header");
        // }

        // String token = authorizationHeader.substring(7); // Skip "Bearer "
        // System.out.println("Extracted token: " + token);

        if (timelineEnabled) {
            ResponseEntity response = timeLineService.userCheckLocking(id);

            if (response != null) {
                return response;
            } else {
                return userService.userCheck(id);
            }
        }

        return userService.userCheck(id);
    }

    // @GetMapping("logoutToken")
    // public ResponseEntity<?> logout(HttpServletRequest request) {
    // String authorizationHeader = request.getHeader("Authorization");

    // if (authorizationHeader == null || !authorizationHeader.startsWith("Bearer
    // ")) {
    // System.out.println("Missing or invalid authorization header");
    // return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Missing or
    // invalid authorization header");
    // }

    // String token = authorizationHeader.substring(7); // Skip "Bearer "
    // // Add logic here to invalidate the token
    // // ...

    // TokenBlacklist.addToBlacklist(token);

    // return ResponseEntity.ok().body("Logout successful");
    // }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ResponseEntity<Object> handleValidationExceptions(MethodArgumentNotValidException ex) {
        Map<String, String> errors = new HashMap<>();
        ex.getBindingResult().getAllErrors().forEach((error) -> {
            String fieldName = ((FieldError) error).getField();
            String errorMessage = error.getDefaultMessage();
            errors.put(fieldName, errorMessage);
        });
        return new ResponseEntity<>(errors, HttpStatus.BAD_REQUEST);
    }

    @PutMapping("forgotPassword/{email}")
    public ResponseEntity<?> forgotPasswordd(@PathVariable String email) {
        // TODO: process PUT request
        System.out.println(email);
        return userService.forgotPassword(email);
    }

    @PutMapping("checkPassword/{email}/{otp}")
    public ResponseEntity<?> checkPassword(@PathVariable String email, @PathVariable String otp) {

        return userService.validatePassword(email, otp);
    }

    @PostMapping("changePassword")
    public ResponseEntity<?> PasswordChange(@RequestBody PasswordDto pd) {
        return userService.PasswordChange(pd);
    }

}
