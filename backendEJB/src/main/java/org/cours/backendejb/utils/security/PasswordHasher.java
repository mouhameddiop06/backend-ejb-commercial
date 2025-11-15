package org.cours.backendejb.utils.security;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.util.Base64;

/**
 * Utilitaire pour le hachage et la vérification des mots de passe
 */
public class PasswordHasher {
    
    private static final String ALGORITHM = "SHA-256";
    private static final int SALT_LENGTH = 16;
    private static final int TEMP_PASSWORD_LENGTH = 12;
    private static final String TEMP_PASSWORD_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    
    /**
     * Hache un mot de passe avec un salt aléatoire
     * @param plainPassword le mot de passe en clair
     * @return le mot de passe hashé avec salt (format: salt:hash)
     */
    public static String hashPassword(String plainPassword) {
        try {
            // Générer un salt aléatoire
            SecureRandom random = new SecureRandom();
            byte[] salt = new byte[SALT_LENGTH];
            random.nextBytes(salt);
            
            // Hacher le mot de passe avec le salt
            MessageDigest md = MessageDigest.getInstance(ALGORITHM);
            md.update(salt);
            byte[] hashedPassword = md.digest(plainPassword.getBytes());
            
            // Encoder en Base64 et retourner salt:hash
            String saltEncoded = Base64.getEncoder().encodeToString(salt);
            String hashEncoded = Base64.getEncoder().encodeToString(hashedPassword);
            
            return saltEncoded + ":" + hashEncoded;
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("Algorithme de hachage non disponible", e);
        }
    }
    
    /**
     * Vérifie un mot de passe contre son hash
     * @param plainPassword le mot de passe en clair à vérifier
     * @param hashedPassword le mot de passe hashé (format: salt:hash)
     * @return true si le mot de passe correspond, false sinon
     */
    public static boolean verifyPassword(String plainPassword, String hashedPassword) {
        try {
            // Extraire le salt et le hash
            String[] parts = hashedPassword.split(":");
            if (parts.length != 2) {
                return false;
            }
            
            byte[] salt = Base64.getDecoder().decode(parts[0]);
            String storedHash = parts[1];
            
            // Hacher le mot de passe fourni avec le même salt
            MessageDigest md = MessageDigest.getInstance(ALGORITHM);
            md.update(salt);
            byte[] hashedInput = md.digest(plainPassword.getBytes());
            String inputHash = Base64.getEncoder().encodeToString(hashedInput);
            
            // Comparer les hashes
            return inputHash.equals(storedHash);
        } catch (Exception e) {
            return false;
        }
    }
    
    /**
     * Génère un mot de passe temporaire aléatoire
     * @return un mot de passe temporaire
     */
    public static String generateTemporaryPassword() {
        SecureRandom random = new SecureRandom();
        StringBuilder password = new StringBuilder();
        
        for (int i = 0; i < TEMP_PASSWORD_LENGTH; i++) {
            password.append(TEMP_PASSWORD_CHARS.charAt(random.nextInt(TEMP_PASSWORD_CHARS.length())));
        }
        
        return password.toString();
    }
}
