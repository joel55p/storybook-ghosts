import PropertyCard from './PropertyCard'
import {properties} from '../../data/properties'
properties[0]
export default {
  title: 'Components/PropertyCard',
  component: PropertyCard,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['Default', 'Catastrophic', 'Friendly', 'NonNegotiable', 'Expensive'],
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
    },
    disabled: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    onClick: { action: 'clicked' },
  },
}



export const Catastrophic = {
  args: {
    property: properties[2],
  },
}



export const Default = {
  args: {
    property: properties[0],
  },
}

export const Friendly = {
  args: {
    property: properties[1],
  },
}

export const NonNegotiable = {
  args: {
    property: properties[1],
  },
}

export const Expensive = {
  args: {
    property: properties[2],
  
  },
}



