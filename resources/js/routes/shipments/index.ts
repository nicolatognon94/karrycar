import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\ShipmentsController::index
* @see app/Http/Controllers/ShipmentsController.php:15
* @route '/shipments'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/shipments',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ShipmentsController::index
* @see app/Http/Controllers/ShipmentsController.php:15
* @route '/shipments'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipmentsController::index
* @see app/Http/Controllers/ShipmentsController.php:15
* @route '/shipments'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ShipmentsController::index
* @see app/Http/Controllers/ShipmentsController.php:15
* @route '/shipments'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ShipmentsController::index
* @see app/Http/Controllers/ShipmentsController.php:15
* @route '/shipments'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ShipmentsController::index
* @see app/Http/Controllers/ShipmentsController.php:15
* @route '/shipments'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ShipmentsController::index
* @see app/Http/Controllers/ShipmentsController.php:15
* @route '/shipments'
*/
indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

/**
* @see \App\Http\Controllers\ShipmentsController::show
* @see app/Http/Controllers/ShipmentsController.php:41
* @route '/shipments/{shipment}/show'
*/
export const show = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/shipments/{shipment}/show',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ShipmentsController::show
* @see app/Http/Controllers/ShipmentsController.php:41
* @route '/shipments/{shipment}/show'
*/
show.url = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { shipment: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { shipment: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            shipment: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        shipment: typeof args.shipment === 'object'
        ? args.shipment.id
        : args.shipment,
    }

    return show.definition.url
            .replace('{shipment}', parsedArgs.shipment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipmentsController::show
* @see app/Http/Controllers/ShipmentsController.php:41
* @route '/shipments/{shipment}/show'
*/
show.get = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ShipmentsController::show
* @see app/Http/Controllers/ShipmentsController.php:41
* @route '/shipments/{shipment}/show'
*/
show.head = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\ShipmentsController::show
* @see app/Http/Controllers/ShipmentsController.php:41
* @route '/shipments/{shipment}/show'
*/
const showForm = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ShipmentsController::show
* @see app/Http/Controllers/ShipmentsController.php:41
* @route '/shipments/{shipment}/show'
*/
showForm.get = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\ShipmentsController::show
* @see app/Http/Controllers/ShipmentsController.php:41
* @route '/shipments/{shipment}/show'
*/
showForm.head = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: show.url(args, {
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

show.form = showForm

/**
* @see \App\Http\Controllers\ShipmentsController::add_referent
* @see app/Http/Controllers/ShipmentsController.php:48
* @route '/shipments/{shipment}/addReferent'
*/
export const add_referent = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: add_referent.url(args, options),
    method: 'post',
})

add_referent.definition = {
    methods: ["post"],
    url: '/shipments/{shipment}/addReferent',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ShipmentsController::add_referent
* @see app/Http/Controllers/ShipmentsController.php:48
* @route '/shipments/{shipment}/addReferent'
*/
add_referent.url = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { shipment: args }
    }

    if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
        args = { shipment: args.id }
    }

    if (Array.isArray(args)) {
        args = {
            shipment: args[0],
        }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
        shipment: typeof args.shipment === 'object'
        ? args.shipment.id
        : args.shipment,
    }

    return add_referent.definition.url
            .replace('{shipment}', parsedArgs.shipment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ShipmentsController::add_referent
* @see app/Http/Controllers/ShipmentsController.php:48
* @route '/shipments/{shipment}/addReferent'
*/
add_referent.post = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: add_referent.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ShipmentsController::add_referent
* @see app/Http/Controllers/ShipmentsController.php:48
* @route '/shipments/{shipment}/addReferent'
*/
const add_referentForm = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: add_referent.url(args, options),
    method: 'post',
})

/**
* @see \App\Http\Controllers\ShipmentsController::add_referent
* @see app/Http/Controllers/ShipmentsController.php:48
* @route '/shipments/{shipment}/addReferent'
*/
add_referentForm.post = (args: { shipment: number | { id: number } } | [shipment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
    action: add_referent.url(args, options),
    method: 'post',
})

add_referent.form = add_referentForm

const shipments = {
    index: Object.assign(index, index),
    show: Object.assign(show, show),
    add_referent: Object.assign(add_referent, add_referent),
}

export default shipments