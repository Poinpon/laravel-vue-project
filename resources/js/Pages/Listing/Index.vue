<template>
  <div>
    <h1>Listings</h1>
    <div v-if="flash.success" class="success">{{ flash.success }}</div>

    <div v-for="listing in listings" :key="listing.id">
     <div>
      <Link :href="route('listings.show', {listing: listing.id})">
        <ListingAddress :listing="listing" />
      </Link>
    </div>
    <div>
      <Link :href="route('listings.edit', {listing: listing.id})">Edit</Link>
    </div>
    <div>
      <Link :href="route('listings.destroy', {listing: listing.id})" method="DELETE" as="button">Delete</Link>
    </div>
    </div>
  </div>
</template>

<script setup>
import { Link, usePage } from '@inertiajs/vue3'
import ListingAddress from '@/Components/ListingAddress.vue'

const { props } = usePage()
const listings = props.listings
const flash = props.flash || {}
</script>

<style scoped>
.success {
  color: green;
  margin-bottom: 1em;
}
</style>
