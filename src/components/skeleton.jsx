import React from 'react'

const skeleton = () => {
  return (
    <div>
        <Stack flex="1">
        <Skeleton height="5"     variant="pulse" />
        <Skeleton height="5" width="80%"  variant="pulse" />
      </Stack>
    </div>
  )
}

export default skeleton