
package com.cognify_ai.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cognify_ai.entity.Conversation;

public interface ConversationRepository
        extends JpaRepository<Conversation, Long> {

    List<Conversation> findAllByUser_IdOrderByUpdatedAtDesc(Long userId);

    Optional<Conversation> findByConversationIdAndUser_Id(
            String conversationId,
            Long userId);

}
