package com.scrumtracker.service;

import com.scrumtracker.dto.CreateUserRequest;
import com.scrumtracker.entity.Team;
import com.scrumtracker.entity.User;
import com.scrumtracker.enums.Role;
import com.scrumtracker.exception.BusinessException;
import com.scrumtracker.exception.DuplicateResourceException;
import com.scrumtracker.exception.InvalidRequestException;
import com.scrumtracker.exception.ResourceNotFoundException;
import com.scrumtracker.repository.TeamRepository;
import com.scrumtracker.repository.UserRepository;

import jakarta.transaction.Transactional;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.util.List;

@Service
public class AdminService {

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	private final EmailService emailService;
	private final TeamRepository teamRepository;

	private static final String CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789@#$%";
	private static final SecureRandom RANDOM = new SecureRandom();

	public AdminService(UserRepository userRepository, PasswordEncoder passwordEncoder, EmailService emailService,
			TeamRepository teamRepository) {
		super();
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
		this.emailService = emailService;
		this.teamRepository = teamRepository;
	}

	public User createUser(CreateUserRequest request) {
		if (request.getRole() == Role.ADMIN) {
			throw new InvalidRequestException("Admin cannot be created via API");
		}

		if (userRepository.existsByEmail(request.getEmail())) {
			throw new DuplicateResourceException("Email already exists");
		}

		String tempPassword = generateTemporaryPassword(10);

		User user = new User();
		user.setName(request.getName());
		user.setEmail(request.getEmail());
		user.setPassword(passwordEncoder.encode(tempPassword));
		user.setRole(request.getRole());
		user.setEnabled(true);
		user.setFirstLogin(true);

		User saved = userRepository.save(user);

		emailService.sendTemporaryPassword(saved.getEmail(), saved.getName(), tempPassword);

		return saved;
	}

	public List<User> getAllUsers() {
		return userRepository.findAll();
	}

//	public void deleteUser(Long id) {
//		if (!userRepository.existsById(id)) {
//			throw new ResourceNotFoundException("User not found");
//		}
//		userRepository.deleteById(id);
//	}

	@Transactional
	public void deleteUser(Long userId) {
		try {
			userRepository.deleteById(userId);
			userRepository.flush(); 
		} catch (DataIntegrityViolationException ex) {
			throw new BusinessException(
					"User cannot be deleted because they are assigned to a team, story, or standup.");
		}
	}

	private String generateTemporaryPassword(int length) {
		StringBuilder sb = new StringBuilder();
		for (int i = 0; i < length; i++) {
			sb.append(CHARS.charAt(RANDOM.nextInt(CHARS.length())));
		}
		return sb.toString();
	}

	public List<Team> getAllTeams() {
		return teamRepository.findAll();
	}
}