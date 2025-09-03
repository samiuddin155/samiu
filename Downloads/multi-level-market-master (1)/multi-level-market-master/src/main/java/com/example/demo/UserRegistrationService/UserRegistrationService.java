package com.example.demo.UserRegistrationService;

import java.math.BigDecimal;
import java.util.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.Repository.ItemRepository;
import com.example.demo.Repository.ReferralRepository;
import com.example.demo.Repository.UserRepository;
import com.example.demo.Repository.WalletRepository;
import com.example.demo.items.Item;
import com.example.demo.referrals.Referral;
import com.example.demo.users.Users;
import com.example.demo.wallet.Wallet;

import jakarta.transaction.Transactional;

@Service
public class UserRegistrationService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private WalletRepository walletRepository;

    @Autowired
    private ReferralRepository referralRepository;

    @Autowired
    private ItemRepository itemRepository;

    @Autowired
    private JavaMailSender mailSender;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    private Map<String, Users> pendingUsers = new HashMap<>();
    private Map<String, String> otpStore = new HashMap<>();

    private static final BigDecimal REFERRAL_BONUS = BigDecimal.valueOf(50);

    // Generate unique reference code
    private String generateReferenceCode() {
        String code;
        do {
            int number = 100000 + new Random().nextInt(900000);
            code = "REF" + number;
        } while (userRepository.findByReferenceCode(code).isPresent());
        return code;
    }

    // Send OTP to email
    public void sendOtp(String email) {
        String otp = String.format("%06d", new Random().nextInt(999999));
        otpStore.put(email, otp);

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Your OTP for Verification");
        message.setText("Dear user,\n\nYour OTP is: " + otp + "\n\nPlease verify within 5 minutes.");
        mailSender.send(message);
    }

    // Register new user or send OTP
    public String registerOrSendOtp(Users user) {
        Optional<Users> existingUser = userRepository.findByEmail(user.getEmail());

        if (existingUser.isPresent()) {
            sendOtp(existingUser.get().getEmail());
            return "OTP sent to existing user.";
        }

        if (user.getPassword() == null || user.getPassword().trim().isEmpty()) {
            throw new IllegalArgumentException("❌ Password cannot be null or empty for new user.");
        }

        user.setStatus("PENDING");
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setReferenceCode(generateReferenceCode());

        pendingUsers.put(user.getEmail(), user);
        sendOtp(user.getEmail());

        return "OTP sent for new user registration. Please verify.";
    }

  
    @Transactional
    public Users verifyOtpAndRegister(String email, String otp) {
               
    	
    	String storedOtp = otpStore.get(email);
        if (storedOtp == null || !storedOtp.equals(otp)) {
            throw new RuntimeException("Invalid OTP for email: " + email);
        }
        otpStore.remove(email);

       
        Users user = pendingUsers.remove(email);
        if (user == null) {
            user = userRepository.findByEmail(email)
                    .orElseThrow(() -> new RuntimeException("User not found"));
        }

      
        user.setStatus("ACTIVE");
        user = userRepository.save(user);

  
        Wallet wallet = walletRepository.findByUserPhoneNumber(user.getPhoneNumber());
        if (wallet == null) {
            wallet = new Wallet();
            wallet.setUser(user);
            wallet.setWalletBalance(BigDecimal.ZERO);
            wallet = walletRepository.save(wallet);
            user.setWallet(wallet);
        }

        
        
        Item item = itemRepository.findByUserPhoneNumber(user.getPhoneNumber()).orElse(null);
        if (item == null) {
            item = new Item();
            item.setUserPhoneNumber(user.getPhoneNumber());
            List<String> defaultItems = (user.getItemNames() != null && !user.getItemNames().isEmpty())
                    ? user.getItemNames()
                    : Collections.emptyList();
            item.setItemNamesList(defaultItems);
            item.setStatus("PENDING");
            item = itemRepository.save(item);
        }

        
        if (user.getReferredByCode() != null && !user.getReferredByCode().isEmpty()) {
            Optional<Users> referrerOpt = userRepository.findByReferenceCode(user.getReferredByCode());
            if (referrerOpt.isPresent()) {
                Users referrer = referrerOpt.get();

                if (!"SUCCESS".equalsIgnoreCase(item.getStatus())) {
                	   throw new RuntimeException("Referral bonus cannot be applied: Item status is PENDING for user " + user.getPhoneNumber());
                      
                }

                Wallet refWallet = walletRepository.findByUserPhoneNumber(referrer.getPhoneNumber());
                if (refWallet == null) {
                    refWallet = new Wallet();
                    refWallet.setUser(referrer);
                    refWallet.setWalletBalance(BigDecimal.ZERO);
                    refWallet = walletRepository.save(refWallet);
                }

                refWallet.setWalletBalance(refWallet.getWalletBalance().add(REFERRAL_BONUS));
                walletRepository.save(refWallet);

                Referral referral = new Referral();
                referral.setReferrerPhoneNumber(referrer.getPhoneNumber());
                referral.setBonusAmount(REFERRAL_BONUS);
                referralRepository.save(referral);
            }
        }

   
        int referralCount = referralRepository.countByReferrerPhoneNumber(user.getPhoneNumber());
        user.setReferralCount(referralCount);

        return user;
    }
}
