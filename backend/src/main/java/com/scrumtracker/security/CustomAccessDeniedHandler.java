package com.scrumtracker.security;

import java.io.IOException;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.stereotype.Component;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.scrumtracker.exception.ApiErrorResponse;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class CustomAccessDeniedHandler implements AccessDeniedHandler {

	private final ObjectMapper objectMapper;

	public CustomAccessDeniedHandler(ObjectMapper objectMapper) {
		this.objectMapper = objectMapper;
	}

	@Override
	public void handle(HttpServletRequest request, HttpServletResponse response, AccessDeniedException ex)
			throws IOException {

		if (response.isCommitted()) {
			return; // ✅ very important
		}

		ApiErrorResponse error = new ApiErrorResponse(HttpStatus.FORBIDDEN.value(), "Forbidden",
				"You do not have permission to access this resource", request.getRequestURI(),
				List.of(ex.getMessage()));

		response.setStatus(HttpStatus.FORBIDDEN.value());
		response.setContentType("application/json");
		objectMapper.writeValue(response.getWriter(), error);
	}

}