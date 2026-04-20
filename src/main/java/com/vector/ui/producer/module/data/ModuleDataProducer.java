package com.vector.ui.producer.module.data;

import org.springframework.amqp.core.Message;
import org.springframework.amqp.core.MessageBuilder;
import org.springframework.amqp.core.MessageDeliveryMode;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.vector.ui.commons.consts.Constants;
import com.vector.ui.commons.dto.module.DocumentImportJobDTO;
import com.vector.ui.commons.util.JsonUtil;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Component
public class ModuleDataProducer {

    @Autowired
    private RabbitTemplate rabbitTemplate;

    public void sendMessage(String queueName, String message) {
        log.info("Pushing into queue: {}, message: {}", queueName, message);
        Message queueMessage = MessageBuilder.withBody(message.getBytes()).setDeliveryMode(MessageDeliveryMode.PERSISTENT).build();
        rabbitTemplate.convertAndSend(queueName, queueMessage);
    }

    public void pushToQueue(DocumentImportJobDTO bulkImportDTO) throws JsonProcessingException {
        String queue = Constants.CLM_QUEUE_MODULE_DATA_BULK_IMPORT;
        String jsonSerializedMessage = JsonUtil.writeValueAsString(bulkImportDTO);
        sendMessage(queue, jsonSerializedMessage);
    }
}
