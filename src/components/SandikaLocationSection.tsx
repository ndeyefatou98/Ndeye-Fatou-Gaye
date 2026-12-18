import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  Clock,
  Compass,
  ExternalLink,
  Loader2,
  MapPin,
  Navigation,
  Search,
  Truck,
  X,
} from 'lucide-react';
import {
  checkMapsQuotaError,
  useAutocompleteSuggestions,
  useDeliveryRoute,
} from '../hooks/useSandikaMaps';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ResolvedPlaceInfo {
  id: string;
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  googleMapsURI?: string;
}

const DELIVERY_ZONES_PRESETS = [
  {
    id: 'pikine-guediawaye',
    label: 'Pikine / Guédiawaye',
    query: 'Guédiawaye, Dakar, Sénégal',
    delayText: '30 – 45 min',
  },
  {
    id: 'parcelles-keur-massar',
    label: 'Parcelles / Keur Massar',
    query: 'Parcelles Assainies, Dakar, Sénégal',
    delayText: '45 – 75 min',
  },
  {
    id: 'plateau-point-e',
    label: 'Plateau / Point E',
    query: 'Dakar Plateau, Dakar, Sénégal',
    delayText: '60 – 90 min',
  },
  {
    id: 'almadies-ngor-yoff',
    label: 'Almadies / Ngor / Yoff',
    query: 'Les Almadies, Dakar, Sénégal',
    delayText: '75 – 120 min',
  },
];

// Centre cartographique neutre sur l'agglomération de Dakar avant résolution Places API
const DAKAR_VIEWPORT_CENTER: google.maps.LatLngLiteral = {
  lat: 14.754,
  lng: -17.392,
};

const DEFAULT_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=March%C3%A9+Sandika+Pikine+Dakar+S%C3%A9n%C3%A9gal';

function toLatLngLiteral(
  loc: google.maps.LatLng | google.maps.LatLngLiteral | null | undefined,
): google.maps.LatLngLiteral | null {
  if (!loc) return null;
  const lat = typeof loc.lat === 'function' ? loc.lat() : loc.lat;
  const lng = typeof loc.lng === 'function' ? loc.lng() : loc.lng;
  return { lat, lng };
}

function LocationFallbackView({
  externalUrl = DEFAULT_MAPS_URL,
}: {
  externalUrl?: string;
}) {
  return (
    <div className="mt-9 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-5 lg:col-span-5">
        <div className="rounded-2xl border border-[#DCE9D2] bg-[#EDF4E7]/65 p-5 shadow-[0_14px_30px_-18px_rgba(25,59,23,0.18)]">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F681B]">
            Point de départ &amp; Retrait gratuit
          </span>
          <h3 className="mt-1 font-serif text-xl font-semibold text-[#1C1917]">
            Marché Sandika · Stand N° 18
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#4B5E42]">
            Commune de Pikine, Dakar, Sénégal
          </p>
          <div className="mt-3.5 flex flex-wrap items-center gap-4 border-t border-[#DCE9D2] pt-3 text-xs text-[#3B4D34]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="h-3.5 w-3.5 text-[#E64815]" aria-hidden="true" />
              Lun – Sam · 10h – 20h
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium">+221 77 450 82 10</span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E7E2D8] bg-white p-5 shadow-[0_14px_34px_-18px_rgba(25,59,23,0.16)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B655D]">
            Zones desservies en 2h
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {DELIVERY_ZONES_PRESETS.map((preset) => (
              <div
                key={preset.id}
                className="flex min-h-[42px] items-center justify-between gap-2 rounded-lg border border-[#E7E2D8] bg-[#FAF8F3] px-3 py-2 text-xs text-[#1C1917]"
              >
                <span className="truncate font-semibold">{preset.label}</span>
                <span className="shrink-0 text-[10px] tabular-nums text-[#6B655D]">
                  {preset.delayText}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="flex h-[400px] w-full flex-col items-center justify-center rounded-2xl border border-[#E7E2D8] bg-[#EFEBE2] p-8 text-center shadow-[0_22px_50px_-18px_rgba(25,59,23,0.24)] sm:h-[460px] lg:h-full lg:min-h-[500px]">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EDF4E7] text-[#193B17]">
            <MapPin className="h-6 w-6 text-[#E64815]" />
          </div>
          <h3 className="mt-4 font-serif text-2xl font-medium text-[#1C1917]">
            Marché Sandika · Stand N° 18, Pikine
          </h3>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-[#57524C]">
            La carte interactive est temporairement indisponible, mais vous
            pouvez consulter notre position exacte directement sur Google Maps.
          </p>
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#E64815] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#CC3B0D]"
          >
            <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Voir sur Google Maps</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function SandikaLocationInteractive({
  onExternalUrlChange,
}: {
  onExternalUrlChange: (url: string) => void;
}) {
  const apiStatus = useApiLoadingStatus();
  const map = useMap();
  const placesLib = useMapsLibrary('places');

  const [sandikaPlace, setSandikaPlace] = useState<ResolvedPlaceInfo | null>(null);
  const [sandikaLookupError, setSandikaLookupError] = useState(false);
  const [destinationPlace, setDestinationPlace] =
    useState<ResolvedPlaceInfo | null>(null);
  const [activeZoneId, setActiveZoneId] = useState<string | null>(null);
  const [zoneLoadingId, setZoneLoadingId] = useState<string | null>(null);
  const [zoneError, setZoneError] = useState<string | null>(null);

  const [searchInput, setSearchInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeInfoTarget, setActiveInfoTarget] = useState<
    'sandika' | 'destination' | null
  >('sandika');

  const [sandikaMarkerRef, sandikaMarker] = useAdvancedMarkerRef();
  const [destMarkerRef, destMarker] = useAdvancedMarkerRef();

  const sandikaLookupInitiatedRef = useRef(false);
  const zoneCacheRef = useRef<Record<string, ResolvedPlaceInfo>>({});

  const {
    suggestions,
    isLoading: isSuggestLoading,
    error: suggestError,
    retry: retrySuggest,
    resetSession,
  } = useAutocompleteSuggestions(searchInput, {
    includedRegionCodes: ['sn'],
    language: 'fr',
    region: 'SN',
  });

  // Résolution dynamique du Marché Sandika à Pikine via Places API (New)
  useEffect(() => {
    if (!placesLib || sandikaLookupInitiatedRef.current) return;
    sandikaLookupInitiatedRef.current = true;

    let cancelled = false;
    void placesLib.Place.searchByText({
      textQuery: 'Marché Sandika, Pikine, Dakar, Sénégal',
      fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
      language: 'fr',
      region: 'SN',
      maxResultCount: 1,
    })
      .then(({ places }) => {
        if (cancelled) return;
        const first = places?.[0];
        const loc = toLatLngLiteral(first?.location);
        if (first && loc) {
          const resolved: ResolvedPlaceInfo = {
            id: first.id ?? 'sandika-pikine',
            displayName: first.displayName ?? 'Marché Sandika · Pikine',
            formattedAddress: first.formattedAddress ?? 'Pikine, Dakar, Sénégal',
            location: loc,
            googleMapsURI: first.googleMapsURI ?? undefined,
          };
          setSandikaPlace(resolved);
          setSandikaLookupError(false);
          if (map) {
            map.panTo(loc);
            map.setZoom(14);
          }
        } else {
          setSandikaLookupError(true);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        checkMapsQuotaError(err);
        setSandikaLookupError(true);
        console.error('Sandika Place.searchByText failed:', err);
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, map]);

  const {
    routeSummary,
    isLoading: isRouteLoading,
    error: routeError,
  } = useDeliveryRoute(
    sandikaPlace?.location ?? null,
    destinationPlace?.location ?? null,
  );

  useEffect(() => {
    const url =
      destinationPlace && sandikaPlace
        ? `https://www.google.com/maps/dir/?api=1&origin=${sandikaPlace.location.lat},${sandikaPlace.location.lng}&destination=${destinationPlace.location.lat},${destinationPlace.location.lng}&travelmode=driving`
        : sandikaPlace?.googleMapsURI ?? DEFAULT_MAPS_URL;
    onExternalUrlChange(url);
  }, [destinationPlace, sandikaPlace, onExternalUrlChange]);

  const handleRecenterStand = useCallback(() => {
    if (!map || !sandikaPlace) return;
    map.panTo(sandikaPlace.location);
    map.setZoom(15);
    setActiveInfoTarget('sandika');
  }, [map, sandikaPlace]);

  const handleClearRoute = useCallback(() => {
    setDestinationPlace(null);
    setActiveZoneId(null);
    setZoneError(null);
    setSearchInput('');
    if (map && sandikaPlace) {
      map.panTo(sandikaPlace.location);
      map.setZoom(14);
    }
    setActiveInfoTarget('sandika');
  }, [map, sandikaPlace]);

  const handleSelectSuggestion = useCallback(
    async (suggestion: google.maps.places.AutocompleteSuggestion) => {
      if (!placesLib || !suggestion.placePrediction) return;
      const place = suggestion.placePrediction.toPlace();
      setZoneError(null);
      setActiveZoneId(null);

      try {
        await place.fetchFields({
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'viewport',
            'googleMapsURI',
          ],
        });
        const loc = toLatLngLiteral(place.location);
        if (!loc) {
          setZoneError('Coordonnées indisponibles pour cette adresse.');
          return;
        }
        const resolved: ResolvedPlaceInfo = {
          id: place.id ?? 'selected-dest',
          displayName:
            place.displayName ?? suggestion.placePrediction.text.text,
          formattedAddress:
            place.formattedAddress ?? suggestion.placePrediction.text.text,
          location: loc,
          googleMapsURI: place.googleMapsURI ?? undefined,
        };
        setDestinationPlace(resolved);
        setSearchInput(resolved.displayName);
        setShowSuggestions(false);
        setActiveInfoTarget('destination');
        resetSession();
      } catch (err: unknown) {
        checkMapsQuotaError(err);
        console.error('place.fetchFields failed:', err);
        setZoneError('Impossible de charger ce lieu pour le moment.');
      }
    },
    [placesLib, resetSession],
  );

  const handleSelectZonePreset = useCallback(
    async (preset: (typeof DELIVERY_ZONES_PRESETS)[number]) => {
      if (!placesLib) return;
      setZoneError(null);
      setActiveZoneId(preset.id);
      setShowSuggestions(false);

      const cached = zoneCacheRef.current[preset.id];
      if (cached) {
        setDestinationPlace(cached);
        setSearchInput(preset.label);
        setActiveInfoTarget('destination');
        return;
      }

      setZoneLoadingId(preset.id);
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: preset.query,
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'googleMapsURI',
          ],
          language: 'fr',
          region: 'SN',
          maxResultCount: 1,
        });
        const first = places?.[0];
        const loc = toLatLngLiteral(first?.location);
        if (first && loc) {
          const resolved: ResolvedPlaceInfo = {
            id: first.id ?? preset.id,
            displayName: first.displayName ?? preset.label,
            formattedAddress: first.formattedAddress ?? preset.query,
            location: loc,
            googleMapsURI: first.googleMapsURI ?? undefined,
          };
          zoneCacheRef.current[preset.id] = resolved;
          setDestinationPlace(resolved);
          setSearchInput(preset.label);
          setActiveInfoTarget('destination');
        } else {
          setZoneError('Zone introuvable sur la carte.');
        }
      } catch (err: unknown) {
        checkMapsQuotaError(err);
        console.error('Zone searchByText failed:', err);
        setZoneError('Service de recherche indisponible pour cette zone.');
      } finally {
        setZoneLoadingId(null);
      }
    },
    [placesLib],
  );

  if (
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return <LocationFallbackView />;
  }

  return (
    <div className="mt-9 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
      {/* Colonne gauche : Coordonnées du stand + Recherche adresse & Zones */}
      <div className="flex flex-col justify-between gap-5 lg:col-span-5">
        {/* Carte Stand N° 18 */}
        <div className="rounded-2xl border border-[#DCE9D2] bg-[#EDF4E7]/65 p-5 shadow-[0_14px_30px_-18px_rgba(25,59,23,0.18)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F681B]">
                Point de départ &amp; Retrait gratuit
              </span>
              <h3 className="mt-1 font-serif text-xl font-semibold text-[#1C1917]">
                {sandikaPlace?.displayName ?? 'Marché Sandika · Stand N° 18'}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4B5E42]">
                {sandikaPlace?.formattedAddress ??
                  'Commune de Pikine, Dakar, Sénégal'}
              </p>
            </div>

            {sandikaPlace && (
              <button
                type="button"
                onClick={handleRecenterStand}
                title="Recentrer la carte sur le Stand N° 18"
                className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#C9DEC0] bg-white px-3 text-[11px] font-semibold text-[#193B17] transition-all hover:border-[#193B17] hover:bg-[#FAF8F3]"
              >
                <Compass className="h-3.5 w-3.5 text-[#E64815]" aria-hidden="true" />
                <span>Centrer</span>
              </button>
            )}
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-4 border-t border-[#DCE9D2] pt-3 text-xs text-[#3B4D34]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="h-3.5 w-3.5 text-[#E64815]" aria-hidden="true" />
              Lun – Sam · 10h – 20h
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium">+221 77 450 82 10</span>
          </div>
        </div>

        {/* Recherche adresse de livraison (Places Autocomplete New) */}
        <div className="rounded-2xl border border-[#E7E2D8] bg-white p-5 shadow-[0_14px_34px_-18px_rgba(25,59,23,0.16)]">
          <label
            htmlFor="sandika-map-search"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#1C1917]"
          >
            Estimer l’itinéraire vers votre quartier
          </label>
          <p className="mt-1 text-xs text-[#6B655D]">
            Saisissez un quartier à Dakar ou choisissez une zone ci-dessous.
          </p>

          <div className="relative mt-3">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B655D]"
              aria-hidden="true"
            />
            <input
              id="sandika-map-search"
              type="text"
              value={searchInput}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setShowSuggestions(true);
              }}
              placeholder="Ex: Parcelles Assainies, Almadies, Point E..."
              className="min-h-[44px] w-full rounded-lg border border-[#D8D2C5] bg-[#FCFBF8] pr-10 pl-10 text-xs text-[#1C1917] placeholder:text-[#8E877D] focus:border-[#E64815] focus:outline-none"
            />
            {searchInput && (
              <button
                type="button"
                onClick={handleClearRoute}
                aria-label="Effacer l’adresse"
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#6B655D] hover:text-[#1C1917]"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {showSuggestions && suggestions.length > 0 && (
              <ul
                role="listbox"
                aria-label="Suggestions d’adresses Google Maps"
                className="absolute z-30 mt-1.5 max-h-56 w-full overflow-y-auto rounded-xl border border-[#E7E2D8] bg-white py-1.5 shadow-xl"
              >
                {suggestions.map((suggestion) => {
                  const pred = suggestion.placePrediction;
                  if (!pred) return null;
                  return (
                    <li key={pred.placeId || pred.text.text}>
                      <button
                        type="button"
                        onClick={() => void handleSelectSuggestion(suggestion)}
                        className="flex w-full cursor-pointer items-start gap-2.5 px-3.5 py-2.5 text-left text-xs text-[#1C1917] transition-colors hover:bg-[#FAF6EE]"
                      >
                        <MapPin
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E64815]"
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{pred.text.text}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {isSuggestLoading && (
            <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-[#6B655D]">
              <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
              <span>Recherche d’adresses en cours...</span>
            </p>
          )}

          {suggestError && (
            <p role="alert" className="mt-2 text-[11px] text-[#991B1B]">
              Recherche momentanément indisponible.{' '}
              <button
                type="button"
                onClick={retrySuggest}
                className="cursor-pointer font-semibold underline"
              >
                Réessayer
              </button>
            </p>
          )}

          {/* Zones rapides Dakar / Pikine */}
          <div className="mt-4 border-t border-[#EFECE4] pt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B655D]">
              Zones desservies en 2h
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {DELIVERY_ZONES_PRESETS.map((preset) => {
                const isSelected = activeZoneId === preset.id;
                const isLoadingThis = zoneLoadingId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    disabled={isLoadingThis}
                    onClick={() => void handleSelectZonePreset(preset)}
                    className={`flex min-h-[42px] cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 ${
                      isSelected
                        ? 'border-[#193B17] bg-[#193B17] text-white shadow-sm'
                        : 'border-[#E7E2D8] bg-[#FAF8F3] text-[#1C1917] hover:border-[#193B17] hover:bg-[#EDF4E7]/60'
                    }`}
                  >
                    <span className="truncate font-semibold">
                      {preset.label}
                    </span>
                    <span
                      className={`shrink-0 text-[10px] tabular-nums ${
                        isSelected ? 'text-[#F4D27A]' : 'text-[#6B655D]'
                      }`}
                    >
                      {isLoadingThis ? '...' : preset.delayText}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Résultat itinéraire & temps de trajet live */}
          {(isRouteLoading || routeSummary || routeError || zoneError) && (
            <div className="mt-4 rounded-xl border border-[#DCE9D2] bg-[#FAF8F3] p-4">
              {isRouteLoading ? (
                <div className="flex items-center gap-2 text-xs text-[#4B5E42]">
                  <Loader2 className="h-4 w-4 animate-spin text-[#E64815]" />
                  <span>Calcul de l’itinéraire depuis le Marché Sandika...</span>
                </div>
              ) : routeError || zoneError ? (
                <p className="text-xs text-[#991B1B]">
                  {routeError ?? zoneError}
                </p>
              ) : routeSummary && destinationPlace ? (
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2F681B]">
                        Itinéraire calculé
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#1C1917]">
                        Stand Sandika → {destinationPlace.displayName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleClearRoute}
                      className="cursor-pointer text-[11px] font-semibold text-[#6B655D] hover:text-[#E64815]"
                    >
                      Effacer
                    </button>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-3 border-t border-[#E7E2D8] pt-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#6B655D]">
                        Distance routière
                      </p>
                      <p className="mt-0.5 text-base font-bold tabular-nums text-[#1C1917]">
                        {(routeSummary.distanceMeters / 1000).toFixed(1)} km
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#6B655D]">
                        Trajet estimé
                      </p>
                      <p className="mt-0.5 text-base font-bold tabular-nums text-[#193B17]">
                        {Math.max(
                          1,
                          Math.round(routeSummary.durationMillis / 60000),
                        )}{' '}
                        min
                      </p>
                    </div>
                  </div>

                  <p className="mt-2.5 flex items-center gap-1.5 text-[11px] text-[#4B5E42]">
                    <Truck className="h-3.5 w-3.5 shrink-0 text-[#E64815]" aria-hidden="true" />
                    <span>
                      Livraison express en 2h · 1 500 FCFA (offerte dès 20 000 FCFA)
                    </span>
                  </p>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>

      {/* Colonne droite : Carte Google Maps interactive */}
      <div className="lg:col-span-7">
        <div className="relative h-[400px] w-full overflow-hidden rounded-2xl border border-[#E7E2D8] bg-[#EFEBE2] shadow-[0_22px_50px_-18px_rgba(25,59,23,0.24)] sm:h-[460px] lg:h-full lg:min-h-[540px]">
          <GoogleMap
            mapId="DEMO_MAP_ID"
            defaultCenter={DAKAR_VIEWPORT_CENTER}
            defaultZoom={13}
            gestureHandling="cooperative"
            mapTypeControl={false}
            streetViewControl={true}
            fullscreenControl={true}
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            className="h-full w-full"
          >
            {sandikaPlace && (
              <AdvancedMarker
                ref={sandikaMarkerRef}
                position={sandikaPlace.location}
                title={sandikaPlace.displayName}
                onClick={() => setActiveInfoTarget('sandika')}
              >
                <Pin
                  background="#193B17"
                  borderColor="#F4A918"
                  glyphColor="#F4A918"
                />
              </AdvancedMarker>
            )}

            {destinationPlace && (
              <AdvancedMarker
                ref={destMarkerRef}
                position={destinationPlace.location}
                title={destinationPlace.displayName}
                onClick={() => setActiveInfoTarget('destination')}
              >
                <Pin
                  background="#E64815"
                  borderColor="#FFFFFF"
                  glyphColor="#FFFFFF"
                />
              </AdvancedMarker>
            )}

            {activeInfoTarget === 'sandika' && sandikaPlace && sandikaMarker && (
              <InfoWindow
                anchor={sandikaMarker}
                onCloseClick={() => setActiveInfoTarget(null)}
              >
                <div className="max-w-[220px] p-1 font-sans">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#2F681B]">
                    Stand N° 18 · SANDIKA délices
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#1C1917]">
                    {sandikaPlace.displayName}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#57524C]">
                    {sandikaPlace.formattedAddress}
                  </p>
                  <p className="mt-1 text-[10px] font-medium text-[#E64815]">
                    Lun – Sam · 10h – 20h
                  </p>
                </div>
              </InfoWindow>
            )}

            {activeInfoTarget === 'destination' &&
              destinationPlace &&
              destMarker && (
                <InfoWindow
                  anchor={destMarker}
                  onCloseClick={() => setActiveInfoTarget(null)}
                >
                  <div className="max-w-[220px] p-1 font-sans">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#E64815]">
                      Zone de livraison
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#1C1917]">
                      {destinationPlace.displayName}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#57524C]">
                      {destinationPlace.formattedAddress}
                    </p>
                    {routeSummary && (
                      <p className="mt-1 text-[11px] font-semibold tabular-nums text-[#193B17]">
                        {(routeSummary.distanceMeters / 1000).toFixed(1)} km ·{' '}
                        {Math.max(
                          1,
                          Math.round(routeSummary.durationMillis / 60000),
                        )}{' '}
                        min
                      </p>
                    )}
                  </div>
                </InfoWindow>
              )}
          </GoogleMap>

          {sandikaLookupError && (
            <div className="absolute bottom-3 left-3 z-20 rounded-lg bg-white/95 px-3 py-2 text-[11px] text-[#57524C] shadow-md">
              Utilisez la recherche ci-contre pour centrer la carte sur Pikine ou Dakar.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function SandikaLocationSection({ hasApiKey }: { hasApiKey: boolean }) {
  const { ref: sectionRef, isVisible } = useScrollReveal(0.08);
  const [externalUrl, setExternalUrl] = useState(DEFAULT_MAPS_URL);

  return (
    <section
      ref={sectionRef}
      id="localisation"
      className="border-t border-[#E7E2D8] bg-[#FCFBF8] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* En-tête éditorial */}
        <div
          className={`flex flex-col justify-between gap-6 border-b border-[#E7E2D8] pb-7 transition-all duration-700 md:flex-row md:items-end ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3B7A21]">
              <MapPin className="h-3.5 w-3.5 text-[#E64815]" aria-hidden="true" />
              <span>LOCALISATION &amp; LIVRAISON GOOGLE MAPS</span>
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
              Localisez notre stand à Pikine et testez votre adresse de livraison
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57524C]">
              Retirez votre panier gratuitement au Stand N° 18 du Marché Sandika ou
              vérifiez l’itinéraire de livraison en 2h partout à Dakar.
            </p>
          </div>

          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[44px] w-fit shrink-0 items-center gap-2 rounded-lg border border-[#D8D2C5] bg-white px-5 text-xs font-semibold text-[#1C1917] shadow-[0_8px_18px_-8px_rgba(25,59,23,0.18)] transition-all hover:-translate-y-0.5 hover:border-[#193B17] hover:bg-[#FAF8F3] whitespace-nowrap"
          >
            <Navigation className="h-3.5 w-3.5 text-[#E64815]" aria-hidden="true" />
            <span>Ouvrir dans Google Maps</span>
            <ExternalLink className="h-3 w-3 text-[#6B655D]" aria-hidden="true" />
          </a>
        </div>

        <div
          style={{ transitionDelay: '120ms' }}
          className={`transition-all duration-700 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          {hasApiKey ? (
            <SandikaLocationInteractive onExternalUrlChange={setExternalUrl} />
          ) : (
            <LocationFallbackView externalUrl={externalUrl} />
          )}
        </div>
      </div>
    </section>
  );
}
