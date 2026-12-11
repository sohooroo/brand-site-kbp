import React from 'react'

const Logo = ({className=''}) => {
    return (
        <img
            src='/images/kbp-logo.svg'
            alt='Kittybunnypony'
            className={`logo ${className}`}
        />
    )
}

export default Logo