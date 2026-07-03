"use client"

import { motion } from "motion/react"
import { Message, MessageAvatar, MessageContent } from "./message"
import { Bubble, BubbleContent } from "./bubble"

// import { Message, MessageAvatar, MessageContent } from "@/components/ui/message"

type MessageAnimatedProps = {
  children: React.ReactNode
  align?: "start" | "end"
  avatar?: React.ReactNode
  animation?: "fade" | "slide" | "scale"
}

export function MessageAnimated({
  children,
  align = "start",
  avatar,
  animation = "fade",
}: MessageAnimatedProps) {
  const variants = {
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
    },
    slide: {
      initial: {
        opacity: 0,
        y: 20,
      },
      animate: {
        opacity: 1,
        y: 0,
      },
    },
    scale: {
      initial: {
        opacity: 0,
        scale: 0.95,
      },
      animate: {
        opacity: 1,
        scale: 1,
      },
    },
  }

  return (
    <motion.div
      initial={variants[animation].initial}
      animate={variants[animation].animate}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
    >
      <Message align={align}>
        {avatar && <MessageAvatar>{avatar}</MessageAvatar>}

        <MessageContent>
          <Bubble>
            <BubbleContent>{children}</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </motion.div>
  )
}
