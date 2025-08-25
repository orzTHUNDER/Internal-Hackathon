package com.error;

import org.apache.coyote.BadRequestException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.ResponseStatus;

import jakarta.servlet.http.HttpServletRequest;

@ControllerAdvice
public class HandleException {
    @ResponseBody
    @ResponseStatus(value = HttpStatus.NOT_FOUND)
    @ExceptionHandler(value = { Exception.class })
    public ErrorMapper hadleError(Exception e, HttpServletRequest request) {
        return new ErrorMapper(HttpStatus.NOT_FOUND.value(), e.getMessage());
    }

    @ResponseBody
    @ResponseStatus(value = HttpStatus.FORBIDDEN)
    @ExceptionHandler(value = { BadRequestException.class })
    public ErrorMapper handleBadRequest(BadRequestException e, HttpServletRequest request) {
        return new ErrorMapper(HttpStatus.FORBIDDEN.value(), e.getMessage());
    }
}
