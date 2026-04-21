package com.vector.ui.producer.module.data;

import org.springframework.stereotype.Component;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.vector.ui.commons.dto.module.DocumentImportJobDTO;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Component
public class ModuleDataProducer {

    // @Autowired
    // private RabbitTemplate rabbitTemplate;

    // TODO: need to add rabbit template configuration
    public void sendMessage(String queueName, String message) {
        // log.info("Pushing into queue: {}, message: {}", queueName, message);
        // Message queueMessage = MessageBuilder.withBody(message.getBytes()).setDeliveryMode(MessageDeliveryMode.PERSISTENT).build();
        // rabbitTemplate.convertAndSend(queueName, queueMessage);
    }

    public void pushToQueue(DocumentImportJobDTO bulkImportDTO) throws JsonProcessingException {
        // String queue = Constants.CLM_QUEUE_MODULE_DATA_BULK_IMPORT;
        // String jsonSerializedMessage = JsonUtil.writeValueAsString(bulkImportDTO);
        // sendMessage(queue, jsonSerializedMessage);
    }
}
